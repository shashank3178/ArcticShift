'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Activity, ArrowLeftRight, ArrowUpRight, Boxes, FolderKanban, LayoutDashboard, PlugZap, Settings, Menu, X, ChevronRight, Plus, ArrowUpRight } from 'lucide-react';

const nav = [
  ['Overview', '/dashboard', LayoutDashboard], ['Projects', '/projects', FolderKanban],
  ['Pipelines', '/pipelines', ArrowLeftRight], ['Integrations', '/integrations', Boxes],
  ['Connections', '/connections', PlugZap], ['Activity', '/activity', Activity], ['Settings', '/settings', Settings],
] as const;
type Workspace = { id: string; name: string; slug: string; members?: Array<{ role: string }> };
export function Shell({ children, user }: { children: React.ReactNode; user: { name?: string | null; email?: string | null } }) {
  const path = usePathname(), router = useRouter();
  const [open, setOpen] = useState(false), [workspaces, setWorkspaces] = useState<Workspace[]>([]), [active, setActive] = useState(''), [switching, setSwitching] = useState(false);
  const label = path === '/dashboard' ? 'Overview' : nav.find(([, href]) => path === href || path.startsWith(href + '/'))?.[0] ?? (path.startsWith('/docs') ? 'Documentation' : 'Workspace');
  useEffect(() => { fetch('/api/organizations', { cache: 'no-store' }).then(r => r.json()).then(j => { setWorkspaces(j.organizations ?? []); setActive(j.activeOrganizationId ?? ''); }).catch(() => {}); }, []);
  async function switchWorkspace(id: string) {
    if (!id || id === active) return; setSwitching(true);
    try { const r = await fetch('/api/organizations/active', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ organizationId: id }) }); const j = await r.json(); if (!r.ok) throw new Error(j.error?.message ?? 'Could not switch workspace.'); setActive(id); router.refresh(); window.location.reload(); }
    catch (e) { window.alert(e instanceof Error ? e.message : 'Could not switch workspace.'); } finally { setSwitching(false); }
  }
  async function createWorkspace() {
    const name = window.prompt('New workspace name'); if (!name?.trim()) return;
    try { const r = await fetch('/api/organizations', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name }) }); const j = await r.json(); if (!r.ok) throw new Error(j.error?.message ?? 'Could not create workspace.'); window.location.reload(); }
    catch (e) { window.alert(e instanceof Error ? e.message : 'Could not create workspace.'); }
  }
  return <div className="min-h-screen min-w-0">
    <aside className={'fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r p-4 transition-transform lg:translate-x-0 ' + (open ? 'translate-x-0' : '-translate-x-full')} style={{ background: 'var(--panel)', borderColor: 'var(--line)' }}>
      <div className="flex h-12 items-center justify-between px-2"><Link href="/dashboard" aria-label="ArcticShift dashboard"><Image src="/arcticshift-horizontal-color.svg" alt="ArcticShift" width={158} height={48} priority /></Link><button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close navigation"><X size={18} /></button></div>
      <div className="mt-7 mb-2 px-2 text-[10px] font-bold tracking-widest muted">WORKSPACE</div>
      <nav className="space-y-1">{nav.map(([title, href, Icon]) => <Link key={href} href={href} onClick={() => setOpen(false)} className={'sidebar-link ' + (path === href || path.startsWith(href + '/') ? 'active' : '')}><Icon size={17}/><span className="flex-1">{title}</span>{(path === href || path.startsWith(href + '/')) && <ChevronRight size={14}/>}</Link>)}</nav>
      <Link href="/docs" target="_blank" rel="noopener noreferrer" className="sidebar-link mt-2">Documentation <ArrowUpRight size={14}/></Link>
      <div className="mt-auto rounded-lg p-3" style={{ background: 'var(--bg)' }}><div className="text-xs font-semibold">ArcticShift</div><div className="mt-1 text-[11px] muted">Data integration platform</div></div>
    </aside>
    <div className="lg:pl-64 min-w-0">
      <header className="sticky top-0 z-30 flex h-14 min-h-14 flex-nowrap items-center gap-3 overflow-hidden border-b px-3 md:px-6" style={{ background: 'var(--panel)', borderColor: 'var(--line)' }}>
        <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu size={20}/></button>
        <div className="hidden items-center gap-2 text-sm md:flex"><span className="muted">Workspace</span><ChevronRight size={14} className="muted"/><b>{label}</b></div>
        <div className="ml-auto flex min-w-0 flex-nowrap items-center justify-end gap-2 overflow-x-auto">
          <label className="sr-only" htmlFor="workspace-switcher">Active workspace</label>
          <select id="workspace-switcher" className="field w-32 shrink-0 py-1.5 text-xs sm:w-40" value={active} disabled={switching} onChange={e => switchWorkspace(e.target.value)}>{workspaces.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}</select>
          <button className="btn shrink-0 py-1.5" title="Create workspace" onClick={createWorkspace}><Plus size={14}/><span className="hidden sm:inline">Workspace</span></button>
          <div className="hidden shrink-0 text-right xl:block"><div className="text-[10px] muted">Signed in as</div><div className="text-xs font-semibold">{user.name ?? user.email ?? 'Your account'}</div><div className="text-[11px] muted">{user.email}</div></div>
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold" style={{ background: 'var(--frost)', color: 'var(--navy)' }}>{(user.name ?? user.email ?? 'A').slice(0,1).toUpperCase()}</div>
          <a className="btn shrink-0 py-1.5" href="/auth/logout">Sign out</a>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1500px] min-w-0 p-4 md:p-7">{children}</main>
    </div>
    {open && <button className="fixed inset-0 z-30 bg-black/30 lg:hidden" onClick={() => setOpen(false)} aria-label="Close navigation"/>}
    <div className="desktop-required" role="status"><div className="rounded-xl border bg-white p-5 text-center shadow-xl"><div className="text-base font-bold">Please use ArcticShift on a desktop</div><p className="mt-2 text-sm">The workspace is designed for a desktop, laptop or wide tablet. Open this page on a wider screen for the best experience.</p></div></div>
  </div>;
}
