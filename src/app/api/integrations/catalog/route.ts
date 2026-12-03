import { requireOrg } from '@/lib/auth';
import { db } from '@/lib/db';
import { engineFor } from '@/lib/airbyte/client';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const auth = await requireOrg();
  if (auth.error) return auth.error;

  const params = new URL(request.url).searchParams;
  const installationId = params.get('installationId');
  const workspaceId = params.get('workspaceId');
  if (!installationId || !workspaceId) {
    return NextResponse.json({ error: { code: 'VALIDATION_ERROR', message: 'installationId and workspaceId are required.' } }, { status: 400 });
  }

  const installation = await db.engineInstallation.findFirst({
    where: { id: installationId, organizationId: auth.org.id, enabled: true },
    select: { id: true, workspaceId: true },
  });
  if (!installation) {
    return NextResponse.json({ error: { code: 'INSTALLATION_NOT_FOUND', message: 'Airbyte installation not found.' } }, { status: 404 });
  }
  if (installation.workspaceId !== workspaceId) {
    return NextResponse.json({ error: { code: 'WORKSPACE_MISMATCH', message: 'The requested workspace does not match this installation.' } }, { status: 403 });
  }

  try {
    const client = await engineFor(auth.org.id, installation.id);
    const workspacePath = `workspaces/${encodeURIComponent(workspaceId)}/definitions`;
    const [sources, destinations, sourceDefinitions, destinationDefinitions] = await Promise.all([
      client.request('sources?' + new URLSearchParams({ workspaceIds: workspaceId, limit: '100' })),
      client.request('destinations?' + new URLSearchParams({ workspaceIds: workspaceId, limit: '100' })),
      client.request(`${workspacePath}/sources`),
      client.request(`${workspacePath}/destinations`),
    ]);
    return NextResponse.json({ sources, destinations, sourceDefinitions, destinationDefinitions, workspaceId, origin: 'live' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Airbyte catalog request failed.';
    return NextResponse.json({ error: { code: 'AIRBYTE_CATALOG_FAILED', message } }, { status: 502 });
  }
}
