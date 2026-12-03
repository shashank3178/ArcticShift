import { requireOrg, writers, admins } from '@/lib/auth';
import { db } from '@/lib/db';
import { engineFor } from '@/lib/data-service/client';
import { NextResponse } from 'next/server';
import { z } from 'zod';

type Context = { params: Promise<{ id: string }> };
const renameSchema = z.object({ name: z.string().trim().min(2).max(100) });

export async function PATCH(request: Request, { params }: Context) {
  const auth = await requireOrg(writers);
  if (auth.error) return auth.error;
  const { id } = await params;
  const parsed = renameSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: { message: 'Enter a pipeline name between 2 and 100 characters.' } }, { status: 400 });
  const pipeline = await db.pipeline.findFirst({ where: { id, organizationId: auth.org.id }, include: { source: { select: { installationId: true } } } });
  if (!pipeline) return NextResponse.json({ error: { message: 'Pipeline not found in this workspace.' } }, { status: 404 });
  try {
    const client = await engineFor(auth.org.id, pipeline.source.installationId);
    await client.request(`connections/${encodeURIComponent(pipeline.externalConnectionId)}`, { method: 'PATCH', body: JSON.stringify({ name: parsed.data.name }) });
    const updated = await db.pipeline.update({ where: { id }, data: { name: parsed.data.name } });
    await db.auditEvent.create({ data: { organizationId: auth.org.id, userId: auth.user.id, action: 'pipeline.renamed', resourceType: 'Pipeline', resourceId: id } });
    return NextResponse.json({ pipeline: updated });
  } catch (error) {
    return NextResponse.json({ error: { message: error instanceof Error ? error.message : 'Could not rename the pipeline. The remote connection was not changed.' } }, { status: 502 });
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  const auth = await requireOrg(admins);
  if (auth.error) return auth.error;
  const { id } = await params;
  const pipeline = await db.pipeline.findFirst({ where: { id, organizationId: auth.org.id }, include: { source: { select: { installationId: true } } } });
  if (!pipeline) return NextResponse.json({ error: { message: 'Pipeline not found in this workspace.' } }, { status: 404 });
  try {
    const client = await engineFor(auth.org.id, pipeline.source.installationId);
    await client.request(`connections/${encodeURIComponent(pipeline.externalConnectionId)}`, { method: 'DELETE' });
    await db.pipeline.delete({ where: { id } });
    await db.auditEvent.create({ data: { organizationId: auth.org.id, userId: auth.user.id, action: 'pipeline.deleted', resourceType: 'Pipeline', resourceId: id } });
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return NextResponse.json({ error: { message: error instanceof Error ? error.message : 'Could not delete the remote connection. The local pipeline was kept.' } }, { status: 502 });
  }
}
