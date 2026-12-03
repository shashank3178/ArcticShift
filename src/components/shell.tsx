'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Activity, ArrowLeftRight, Boxes, FolderKanban, LayoutDashboard, PlugZap, Settings, Menu, X, ChevronRight } from 'lucide-react';

const nav = [
  ['Overview', '/dashboard', LayoutDashboard],
  ['Projects', '/projects', FolderKanban],
  ['Pipelines', '/pipelines', ArrowLeftRight],
  ['Integrations', '/integrations', Boxes],
  ['Connections', '/connections', PlugZap],
  ['Activity', '/activity', Activity],
  ['Settings', '/settings', Settings],
] as const;

export function Shell({ children, user }: { children: React.ReactNode; user: { name?: string | null; email?: string | null } }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const label = path === '/dashboard' ? 'Overview' : nav.find(([, href]) => path === href || path.startsWith(href + '/'))?.[0] ?? 'Workspace';

  return (
    <div className="min-h-screen">
      <aside className={'fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r p-4 transition-transform lg:translate-x-0 ' + (open ? 'translate-x-0' : '-translate-x-full')} style={{ background: 'var(--panel)', borderColor: 'var(--line)' }}>
        <div className="flex h-12 items-center justify-between px-2">
          <Link href="/dashboard" aria-label="ArcticShift dashboard"><Image src="/arcticshift-horizontal-color.svg" alt="ArcticShift" width={158} height={48} priority /></Link>
          <button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close navigation"><X size={18} /></button>
        </div>
        <div className="mt-7 rounded-lg border p-3" style={{ borderColor: 'var(--line)' }}>
          <div className="text-[10px] font-bold uppercase tracking-widest muted">Signed in as</div>
          <div className="mt-2 truncate text-sm font-semibold">{user.name ?? user.email ?? 'Your account'}</div>
          {user.email && <div className="mt-1 truncate text-xs muted">{user.email}</div>}
        </div>
        <div className="mb-2 mt-8 px-2 text-[10px] font-bold tracking-widest muted">WORKSPACE</div>
        <nav className="space-y-1">
          {nav.map(([title, href, Icon]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className={'sidebar-link ' + (path === href || path.startsWith(href + '/') ? 'active' : '')}>
              <Icon size={17} /> <span className="flex-1">{title}</span>
              {(path === href || path.startsWith(href + '/')) && <ChevronRight size={14} />}
            </Link>
          ))}
        </nav>
        <div className="mt-auto rounded-lg p-3" style={{ background: 'var(--bg)' }}>
          <div className="text-xs font-semibold">ArcticShift</div>
          <div className="mt-1 text-[11px] muted">Data movement control plane · v0.1.0</div>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b px-4 md:px-7" style={{ background: 'var(--panel)', borderColor: 'var(--line)' }}>
          <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
          <div className="hidden items-center gap-2 text-sm md:flex"><span className="muted">Workspace</span><ChevronRight size={14} className="muted" /><b>{label}</b></div>
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden text-right sm:block"><div className="text-xs font-semibold">{user.name ?? 'Account'}</div><div className="text-[11px] muted">{user.email}</div></div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold" style={{ background: 'var(--frost)', color: 'var(--navy)' }}>{(user.name ?? user.email ?? 'A').slice(0, 1).toUpperCase()}</div>
            <a className="btn" href="/auth/logout">Sign out</a>
          </div>
        </header>
        <main className="mx-auto max-w-[1500px] p-4 md:p-7">{children}</main>
      </div>
      {open && <button className="fixed inset-0 z-30 bg-black/30 lg:hidden" onClick={() => setOpen(false)} aria-label="Close navigation" />}
    </div>
  );
}
