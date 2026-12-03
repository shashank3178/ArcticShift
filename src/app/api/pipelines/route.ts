import { requireOrg, writers } from '@/lib/auth';
import { db } from '@/lib/db';
import { engineFor } from '@/lib/airbyte/client';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({
  projectId: z.string().min(1),
  name: z.string().trim().min(2).max(100),
  description: z.string().max(1000).optional(),
  sourceIntegrationId: z.string().min(1),
  destinationIntegrationId: z.string().min(1),
  schedule: z.object({
    scheduleType: z.enum(['manual', 'cron', 'basic']).default('manual'),
    cronExpression: z.string().optional(),
  }).default({ scheduleType: 'manual' }),
  namespaceDefinition: z.enum(['source', 'destination', 'custom_format']).default('destination'),
  namespaceFormat: z.string().optional(),
  nonBreakingSchemaUpdatesBehavior: z.enum(['ignore', 'disable_connection', 'propagate_columns', 'propagate_fully']).default('ignore'),
  dataResidency: z.enum(['auto', 'us', 'eu']).default('auto'),
  configurations: z.object({ streams: z.array(z.record(z.string(), z.unknown())).min(1) }),
});

const syncModes: Record<string, { syncMode: 'full_refresh' | 'incremental'; destinationSyncMode: 'append' | 'overwrite' | 'append_dedup' | 'overwrite_dedup' }> = {
  full_refresh_append: { syncMode: 'full_refresh', destinationSyncMode: 'append' },
  full_refresh_overwrite: { syncMode: 'full_refresh', destinationSyncMode: 'overwrite' },
  full_refresh_overwrite_deduped: { syncMode: 'full_refresh', destinationSyncMode: 'overwrite_dedup' },
  incremental_append: { syncMode: 'incremental', destinationSyncMode: 'append' },
  incremental_deduped_history: { syncMode: 'incremental', destinationSyncMode: 'append_dedup' },
};

export async function GET() {
  const auth = await requireOrg();
  if (auth.error) return auth.error;
  const pipelines = await db.pipeline.findMany({
    where: { organizationId: auth.org.id },
    include: {
      project: { select: { id: true, name: true } },
      source: true,
      destination: true,
      jobs: { take: 1, orderBy: { createdAt: 'desc' } },
    },
    orderBy: { updatedAt: 'desc' },
  });
  return NextResponse.json({ pipelines });
}

export async function POST(request: Request) {
  const auth = await requireOrg(writers);
  if (auth.error) return auth.error;
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: { code: 'VALIDATION_ERROR', message: 'A valid pipeline and explicit stream configuration are required.', issues: parsed.error.flatten() } }, { status: 400 });
  }

  const values = parsed.data;
  const [project, source, destination] = await Promise.all([
    db.project.findFirst({ where: { id: values.projectId, organizationId: auth.org.id } }),
    db.integration.findFirst({ where: { id: values.sourceIntegrationId, organizationId: auth.org.id, direction: 'SOURCE' }, include: { installation: true } }),
    db.integration.findFirst({ where: { id: values.destinationIntegrationId, organizationId: auth.org.id, direction: 'DESTINATION' }, include: { installation: true } }),
  ]);
  if (!project || !source || !destination) {
    return NextResponse.json({ error: { code: 'RESOURCE_NOT_FOUND', message: 'Project, source, or destination was not found in this workspace.' } }, { status: 404 });
  }
  if (source.projectId !== project.id || destination.projectId !== project.id) {
    return NextResponse.json({ error: { code: 'PROJECT_MISMATCH', message: 'The source and destination must both belong to the selected project.' } }, { status: 400 });
  }
  if (source.installationId !== destination.installationId || source.installation.workspaceId !== destination.installation.workspaceId) {
    return NextResponse.json({ error: { code: 'INSTALLATION_MISMATCH', message: 'Source and destination must use the same Airbyte installation and workspace.' } }, { status: 400 });
  }
  if (source.status === 'FAILED' || destination.status === 'FAILED') {
    return NextResponse.json({ error: { code: 'CONNECTOR_UNAVAILABLE', message: 'A connector is marked failed. Review it in Integrations before creating a pipeline.' } }, { status: 409 });
  }

  const configuredStreams = values.configurations.streams.map((entry, index) => {
    const name = String(entry.name ?? '').trim();
    const namespace = entry.namespace == null ? undefined : String(entry.namespace);
    const selectedMode = String(entry.syncMode ?? '');
    const mode = syncModes[selectedMode];
    if (!name || !mode) throw new Error(`Stream ${index + 1} is missing a name or has an unsupported sync mode.`);
    const cursorField = Array.isArray(entry.cursorField) ? entry.cursorField.map(String) : [];
    const primaryKey = Array.isArray(entry.primaryKey) ? entry.primaryKey.map(value => Array.isArray(value) ? value.map(String) : [String(value)]) : [];
    if (mode.syncMode === 'incremental' && cursorField.length === 0) {
      throw new Error(`Incremental stream "${name}" requires a cursor field.`);
    }
    if (mode.destinationSyncMode.endsWith('_dedup') && primaryKey.length === 0) {
      throw new Error(`Deduplicated stream "${name}" requires a primary key.`);
    }
    return {
      stream: { name, ...(namespace ? { namespace } : {}) },
      config: {
        selected: true,
        syncMode: mode.syncMode,
        destinationSyncMode: mode.destinationSyncMode,
        ...(cursorField.length ? { cursorField } : {}),
        ...(primaryKey.length ? { primaryKey } : {}),
      },
    };
  });

  try {
    const client = await engineFor(auth.org.id, source.installationId);
    const body = {
      name: values.name,
      sourceId: source.externalResourceId,
      destinationId: destination.externalResourceId,
      schedule: values.schedule,
      namespaceDefinition: values.namespaceDefinition,
      ...(values.namespaceDefinition === 'custom_format' && values.namespaceFormat ? { namespaceFormat: values.namespaceFormat } : {}),
      nonBreakingSchemaUpdatesBehavior: values.nonBreakingSchemaUpdatesBehavior,
      dataResidency: values.dataResidency,
      configurations: { streams: configuredStreams },
    };
    const external = await client.request<{ connectionId?: string }>('connections', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    if (!external.connectionId) throw new Error('Airbyte did not return a connection ID.');

    const pipeline = await db.pipeline.create({
      data: {
        organizationId: auth.org.id,
        projectId: project.id,
        name: values.name,
        description: values.description,
        sourceIntegrationId: source.id,
        destinationIntegrationId: destination.id,
        externalConnectionId: external.connectionId,
        schedule: values.schedule,
      },
    });
    await db.auditEvent.create({
      data: { organizationId: auth.org.id, userId: auth.user.id, action: 'pipeline.created', resourceType: 'Pipeline', resourceId: pipeline.id },
    });
    return NextResponse.json({ pipeline }, { status: 201 });
  } catch (error) {
    return NextResponse.json({
      error: { code: 'AIRBYTE_CONNECTION_CREATE_FAILED', message: error instanceof Error ? error.message : 'Airbyte connection creation failed.' },
    }, { status: 502 });
  }
}
