import { requireOrg } from '@/lib/auth';
import { db } from '@/lib/db';
import { engineFor } from '@/lib/airbyte/client';
import { NextResponse } from 'next/server';

function statusOf(value: string) {
  const status = value.toLowerCase();
  if (status === 'running') return 'RUNNING';
  if (status === 'succeeded' || status === 'success') return 'SUCCEEDED';
  if (status === 'failed') return 'FAILED';
  if (status === 'cancelled' || status === 'canceled') return 'CANCELLED';
  if (status === 'incomplete') return 'INCOMPLETE';
  if (status === 'queued') return 'QUEUED';
  return 'PENDING';
}

function dateOf(value: unknown): Date | null {
  if (!value) return null;
  const date = typeof value === 'number' ? new Date(value < 1e12 ? value * 1000 : value) : new Date(String(value));
  return Number.isNaN(date.getTime()) ? null : date;
}

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireOrg();
  if (auth.error) return auth.error;

  const { id } = await params;
  const job = await db.jobRun.findFirst({
    where: { id, organizationId: auth.org.id },
    include: { pipeline: { include: { source: { select: { installationId: true } } } } },
  });
  if (!job) return NextResponse.json({ error: { code: 'JOB_NOT_FOUND', message: 'Job not found.' } }, { status: 404 });

  try {
    const client = await engineFor(auth.org.id, job.pipeline.source.installationId);
    const remote = await client.request<Record<string, unknown>>(`jobs/${encodeURIComponent(job.externalJobId)}`);
    const status = statusOf(String(remote.status ?? 'pending'));
    const startedAt = dateOf(remote.startTime ?? remote.startedAt);
    const finishedAt = dateOf(remote.finishTime ?? remote.finishedAt ?? remote.lastUpdatedAt);
    const terminal = ['SUCCEEDED', 'FAILED', 'CANCELLED', 'INCOMPLETE'].includes(status);
    const now = new Date();
    const start = startedAt ?? job.startedAt;
    const duration = typeof remote.duration === 'number'
      ? Math.max(0, Math.round(remote.duration))
      : terminal && start ? Math.max(0, Math.round((now.getTime() - start.getTime()) / 1000)) : job.duration;
    const updated = await db.jobRun.update({
      where: { id: job.id },
      data: {
        status: status as never,
        startedAt: start,
        finishedAt: terminal ? finishedAt ?? now : null,
        duration,
        errorSummary: status === 'FAILED' || status === 'INCOMPLETE'
          ? String(remote.failureReason ?? remote.message ?? 'Airbyte reported an unsuccessful sync.').slice(0, 1000)
          : null,
      },
    });

    if (terminal) {
      await db.pipeline.update({
        where: { id: job.pipelineId },
        data: { status: status === 'SUCCEEDED' ? 'ACTIVE' : 'FAILED' },
      });
    }
    return NextResponse.json({ job: updated, origin: 'live' });
  } catch (error) {
    // A polling failure must not overwrite the last known job status.
    return NextResponse.json({
      job: { id: job.id, status: job.status, startedAt: job.startedAt, finishedAt: job.finishedAt, duration: job.duration, errorSummary: job.errorSummary },
      origin: 'local_snapshot',
      warning: error instanceof Error ? error.message : 'Live job status unavailable.',
    });
  }
}
