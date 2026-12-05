import Link from 'next/link';
import { ArrowLeftRight, ArrowUpRight, Boxes, Database, KeyRound, Layers3, Play, ShieldCheck } from 'lucide-react';
import { connectorTemplates } from '@/lib/connectors/catalog';

const sections = [
  { id: 'overview', title: 'Overview', icon: Layers3 },
  { id: 'workspace', title: 'Workspace and installation', icon: KeyRound },
  { id: 'connectors', title: 'Create integrations', icon: Boxes },
  { id: 'templates', title: 'Connector JSON templates', icon: Database },
  { id: 'pipelines', title: 'Build a pipeline', icon: ArrowLeftRight },
  { id: 'monitor', title: 'Run and monitor', icon: Play },
  { id: 'security', title: 'Security and troubleshooting', icon: ShieldCheck },
];

export default async function DocsPage() {
  const session = await auth0.getSession();
  const workspaceHref = session?.user ? '/dashboard' : '/auth/login?returnTo=/dashboard';
  return (
    <><header className="sticky top-0 z-40 border-b border-white/10 bg-black text-white"><div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 lg:px-8"><Link href="/" className="text-lg font-bold tracking-tight">ArcticShift</Link><nav className="flex items-center gap-5 text-xs font-semibold"><Link href="/" className="text-white/75 hover:text-white">Home</Link><Link href={workspaceHref} className="inline-flex items-center gap-1 bg-white px-4 py-2.5 text-black">Open workspace <ArrowUpRight size={13}/></Link></nav></div></header><main className="mx-auto max-w-6xl min-w-0 space-y-8 px-5 py-10 lg:px-8">
      <header>
        <div className="text-xs font-semibold tracking-widest muted">ARCTICSHIFT / DOCUMENTATION</div>
        <h1 className="mt-2 text-3xl font-bold">Documentation</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 muted">A practical guide to configuring connectors, creating data pipelines and verifying data movement.</p>
      </header>

      <nav aria-label="Documentation sections" className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
        {sections.map(({ id, title, icon: Icon }) => <a key={id} href={'#' + id} className="surface flex items-center gap-3 p-3 text-sm font-semibold hover:border-blue-300"><Icon size={17} style={{ color: 'var(--teal)' }}/>{title}</a>)}
      </nav>

      <section id="overview" className="surface scroll-mt-20 space-y-3 p-5">
        <h2 className="text-xl font-bold">1. How ArcticShift works</h2>
        <p className="text-sm leading-6 muted">ArcticShift is a multi-tenant management and orchestration application for data integration. It stores workspace resources, connector references, pipeline configuration and execution history. The connected execution service runs the actual connector jobs and moves data between systems.</p>
        <div className="grid gap-2 md:grid-cols-3">
          <div className="rounded-md p-3" style={{ background: 'var(--bg)' }}><b className="text-sm">Source</b><p className="mt-1 text-xs muted">Reads tables, collections or objects.</p></div>
          <div className="rounded-md p-3" style={{ background: 'var(--bg)' }}><b className="text-sm">Pipeline</b><p className="mt-1 text-xs muted">Selects streams, sync modes and destination namespace.</p></div>
          <div className="rounded-md p-3" style={{ background: 'var(--bg)' }}><b className="text-sm">Destination</b><p className="mt-1 text-xs muted">Receives the replicated data.</p></div>
        </div>
      </section>

      <section id="workspace" className="surface scroll-mt-20 space-y-3 p-5">
        <h2 className="text-xl font-bold">2. Workspace and service installation</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm leading-6">
          <li>Create or select a workspace using the workspace selector in the top navigation.</li>
          <li>Open <Link className="font-semibold" style={{ color: 'var(--blue)' }} href="/connections">Connections</Link> and choose Add installation.</li>
          <li>Choose the hosted or self-managed deployment type. Supply the external service workspace ID and application credentials.</li>
          <li>Save the installation, then run Test connectivity. A successful result verifies the service API connection; it does not validate every database credential.</li>
        </ol>
        <p className="text-xs muted">The external service workspace ID is different from the ArcticShift workspace and project IDs. Hosted workers must be able to reach the database endpoint; a laptop-only localhost address is not reachable from a remote worker.</p>
      </section>

      <section id="connectors" className="surface scroll-mt-20 space-y-3 p-5">
        <h2 className="text-xl font-bold">3. Create source and destination integrations</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm leading-6">
          <li>Open <Link className="font-semibold" style={{ color: 'var(--blue)' }} href="/integrations">Integrations</Link>.</li>
          <li>Choose Source or Destination, then select the installation and project.</li>
          <li>Select the database, warehouse or cloud storage connector.</li>
          <li>Replace every placeholder in the JSON configuration with the real values for that system. Do not leave any value such as <code>&lt;DATABASE_HOST&gt;</code>.</li>
          <li>Create the connector. Repeat for the other side of the data flow.</li>
        </ol>
        <p className="text-xs muted">Source and destination connector availability and configuration fields can differ. ArcticShift displays a curated set of common connectors; the selected connector version's published specification remains authoritative.</p>
      </section>

      <section id="templates" className="surface scroll-mt-20 space-y-4 p-5">
        <div><h2 className="text-xl font-bold">4. Connector JSON templates</h2><p className="mt-1 text-sm muted">These examples are direction-specific starting points. Replace placeholders and verify fields against the connected service's connector specification before creating a resource.</p></div>
        <div className="space-y-3">
          {connectorTemplates.map(connector => (
            <details key={connector.id} className="rounded-md border p-3" style={{ borderColor: 'var(--line)' }}>
              <summary className="cursor-pointer text-sm font-semibold">{connector.name} <span className="ml-2 text-xs muted">{connector.category} · {connector.directions.join(' / ')}</span></summary>
              <p className="my-2 text-xs muted">{connector.note}</p>
              <div className="grid gap-3 lg:grid-cols-2">
                {connector.directions.includes('SOURCE') && connector.source && <div><h3 className="mb-1 text-xs font-bold">SOURCE</h3><pre className="max-h-80 overflow-auto rounded-md p-3 text-xs leading-5" style={{ background: 'var(--bg)' }}>{JSON.stringify(connector.source, null, 2)}</pre></div>}
                {connector.directions.includes('DESTINATION') && connector.destination && <div><h3 className="mb-1 text-xs font-bold">DESTINATION</h3><pre className="max-h-80 overflow-auto rounded-md p-3 text-xs leading-5" style={{ background: 'var(--bg)' }}>{JSON.stringify(connector.destination, null, 2)}</pre></div>}
              </div>
            </details>
          ))}
        </div>
        <p className="text-xs muted">Templates are not a guarantee that every field is accepted by every connector version. Connector specifications may add required fields, nested authentication objects or different field names. If the service returns a specification, follow it.</p>
      </section>

      <section id="pipelines" className="surface scroll-mt-20 space-y-3 p-5">
        <h2 className="text-xl font-bold">5. Build a pipeline</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm leading-6">
          <li>Open <Link className="font-semibold" style={{ color: 'var(--blue)' }} href="/pipelines/new">Create pipeline</Link>. Select a project, enter a name of at least two characters, and choose the source and destination.</li>
          <li>Both connectors must belong to the selected project and the same service installation/workspace.</li>
          <li>Discover streams. If the schema has changed, use the refresh option to request a fresh discovery.</li>
          <li>Select the streams to migrate. Choose an explicit sync mode for each selected stream.</li>
          <li>For an initial copy, Full Refresh – Overwrite is commonly suitable for a clean destination. Review its destructive overwrite behavior before using it with existing data.</li>
          <li>Configure the destination namespace, optional prefix and schedule. Cron schedules use UTC and recurring schedules are subject to the upstream service's scheduling limits.</li>
          <li>Create the pipeline. Creating it configures the workflow; it does not itself guarantee a successful data transfer.</li>
        </ol>
      </section>

      <section id="monitor" className="surface scroll-mt-20 space-y-3 p-5">
        <h2 className="text-xl font-bold">6. Run and monitor data movement</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6">
          <li>Use Run now on the <Link className="font-semibold" style={{ color: 'var(--blue)' }} href="/pipelines">Pipelines</Link> page to start a manual execution.</li>
          <li>Open <Link className="font-semibold" style={{ color: 'var(--blue)' }} href="/activity">Activity</Link> to inspect job history, status, elapsed time and metrics returned by the execution service.</li>
          <li>Rows and bytes are reported only when the upstream job API provides them. ArcticShift does not invent missing metrics or estimate physical database size.</li>
          <li>Verify destination tables independently using the destination database or warehouse query editor.</li>
        </ul>
      </section>

      <section id="security" className="surface scroll-mt-20 space-y-3 p-5">
        <h2 className="text-xl font-bold">7. Security and troubleshooting</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6">
          <li>Use dedicated database users with only the schema/table permissions required for the pipeline.</li>
          <li>Use TLS where supported. Never commit credentials or place them in screenshots, support tickets or source control.</li>
          <li>Service application secrets are encrypted at rest and are not returned to the browser. Keep the application encryption key stable and backed up securely; rotating it without re-encrypting existing values can make stored credentials unreadable.</li>
          <li>When stream discovery returns no streams, verify source permissions, schema selection, source/destination compatibility, workspace IDs and that both resources belong to the same installation.</li>
          <li>When pipeline validation fails, inspect the field-level response. A pipeline name must contain at least two characters and at least one stream with an explicit sync mode must be selected.</li>
          <li>A hosted execution service cannot reach a database listening only on your computer's localhost. Use a reachable endpoint or a properly configured self-managed deployment.</li>
        </ul>
        <p className="text-xs muted">For security-sensitive deployments, also review network egress restrictions, tenant authorization, audit logs, secret rotation and the deployment's access-control configuration.</p>
      </section>
    </main></>
  );
}
