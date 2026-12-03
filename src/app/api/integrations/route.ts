import { requireOrg, writers } from '@/lib/auth';
import { db } from '@/lib/db';
import { engineFor } from '@/lib/data-service/client';
import { resourceSchema } from '@/lib/validation';
import { NextResponse } from 'next/server';

export async function GET() {
  const auth = await requireOrg();
  if (auth.error) return auth.error;
  const integrations = await db.integration.findMany({
    where: { organizationId: auth.org.id },
    include: {
      project: { select: { id: true, name: true } },
      installation: { select: { id: true, name: true, workspaceId: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json({ integrations });
}

export async function POST(request: Request) {
  const auth = await requireOrg(writers);
  if (auth.error) return auth.error;

  const parsed = resourceSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: { code: 'VALIDATION_ERROR', message: 'Invalid connector configuration.', issues: parsed.error.flatten() } }, { status: 400 });
  }

  const values = parsed.data;
  if (!values.definitionId && !values.connectorType) {
    return NextResponse.json({ error: { code: 'CONNECTOR_TYPE_REQUIRED', message: 'Provide a standard connector type or a custom connector definition ID.' } }, { status: 400 });
  }

  const [project, installation] = await Promise.all([
    db.project.findFirst({ where: { id: values.projectId, organizationId: auth.org.id } }),
    db.engineInstallation.findFirst({ where: { id: values.installationId, organizationId: auth.org.id, enabled: true } }),
  ]);
  if (!project || !installation) {
    return NextResponse.json({ error: { code: 'RESOURCE_NOT_FOUND', message: 'Project or the connected service installation not found.' } }, { status: 404 });
  }
  if (!installation.workspaceId) {
    return NextResponse.json({ error: { code: 'WORKSPACE_REQUIRED', message: 'Configure a workspace ID on this installation first.' } }, { status: 400 });
  }

  const direction = request.headers.get('x-arctic-direction') === 'DESTINATION' ? 'DESTINATION' : 'SOURCE';
  try {
    const client = await engineFor(auth.org.id, installation.id);
    const body = {
      name: values.name,
      workspaceId: installation.workspaceId,
      ...(values.definitionId ? { definitionId: values.definitionId } : {}),
      configuration: {
        ...values.configuration,
        ...(!values.definitionId ? { [direction === 'SOURCE' ? 'sourceType' : 'destinationType']: values.connectorType } : {}),
      },
    };
    const external = await client.request<Record<string, unknown>>(direction === 'SOURCE' ? 'sources' : 'destinations', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    const externalResourceId = String(external[direction === 'SOURCE' ? 'sourceId' : 'destinationId'] ?? '');
    if (!externalResourceId) throw new Error('the connected service did not return a connector ID.');

    const integration = await db.integration.create({
      data: {
        organizationId: auth.org.id,
        projectId: project.id,
        installationId: installation.id,
        name: values.name,
        connectorType: values.connectorType ?? 'custom',
        connectorDefinitionId: values.definitionId,
        direction,
        externalResourceId,
        // Creation means the connected service accepted the resource, not that its database connection was tested.
        status: 'UNKNOWN',
      },
    });
    await db.auditEvent.create({
      data: {
        organizationId: auth.org.id,
        userId: auth.user.id,
        action: `integration.${direction.toLowerCase()}.created`,
        resourceType: 'Integration',
        resourceId: integration.id,
      },
    });
    return NextResponse.json({ integration }, { status: 201 });
  } catch (error) {
    return NextResponse.json({
      error: { code: 'AIRBYTE_RESOURCE_CREATE_FAILED', message: error instanceof Error ? error.message : 'the connected service connector creation failed.' },
    }, { status: 502 });
  }
}
