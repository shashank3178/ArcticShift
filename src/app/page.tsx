import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Database, GitBranch, ShieldCheck, Workflow } from 'lucide-react';

const features = [
  { icon: Database, title: 'One control plane', text: 'Bring Airbyte workspaces, source systems, and destinations into one operational view.' },
  { icon: Workflow, title: 'Pipelines you can trust', text: 'Configure streams and sync behavior explicitly, then launch and monitor real Airbyte jobs.' },
  { icon: ShieldCheck, title: 'Security by design', text: 'Keep connector credentials server-side, encrypted at rest, and scoped to your workspace.' },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-950">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" aria-label="ArcticShift home">
          <Image src="/arcticshift-horizontal-color.svg" alt="ArcticShift" width={176} height={52} priority />
        </Link>
        <nav className="flex items-center gap-3">
          <Link href="/auth/login?returnTo=/dashboard" className="hidden px-4 py-2 text-sm font-semibold text-slate-700 hover:text-blue-700 sm:inline-flex">Sign in</Link>
          <Link href="/auth/login?returnTo=/dashboard" className="inline-flex items-center gap-2 border border-slate-950 bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 hover:border-blue-700">
            Open workspace <ArrowUpRight size={15} />
          </Link>
        </nav>
      </header>

      <section className="relative border-y border-slate-200 bg-[#f5f9ff]">
        <div className="pointer-events-none absolute inset-0 opacity-50" style={{ backgroundImage: 'linear-gradient(rgba(37,99,235,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,.07) 1px, transparent 1px)', backgroundSize: '44px 44px' }} />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-10 lg:py-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 border border-blue-200 bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.18em] text-blue-700">
              <span className="h-2 w-2 bg-blue-600" /> Data movement, under control
            </div>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-.055em] sm:text-6xl lg:text-7xl">
              Your data pipelines. <span className="text-blue-700">One clear view.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              ArcticShift is the control plane for managing Airbyte installations, connecting databases, building migration pipelines, and tracking every sync.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/auth/login?returnTo=/dashboard" className="inline-flex items-center gap-3 bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-800">
                Get started <ArrowRight size={16} />
              </Link>
              <a href="#platform" className="border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 hover:border-slate-500">Explore the platform</a>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-2"><ShieldCheck size={15} className="text-blue-700" /> Encrypted credentials</span>
              <span className="flex items-center gap-2"><GitBranch size={15} className="text-blue-700" /> Explicit stream control</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 border border-blue-200" />
            <div className="relative border border-slate-800 bg-[#101b2c] p-5 text-white shadow-2xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div><div className="text-[10px] font-bold uppercase tracking-[.2em] text-blue-300">ArcticShift / Overview</div><div className="mt-1 text-sm font-semibold">Pipeline operations</div></div>
                <div className="border border-emerald-400/30 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300">Live control</div>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-2">
                {[['04','Pipelines'],['12','Connectors'],['98.4%','Success rate']].map(([value,label]) => <div key={label} className="border border-white/10 bg-white/[.04] p-3"><div className="text-2xl font-semibold tracking-tight">{value}</div><div className="mt-1 text-[10px] text-slate-400">{label}</div></div>)}
              </div>
              <div className="mt-6 border border-white/10 p-4">
                <div className="mb-4 flex items-center justify-between"><span className="text-xs font-semibold">Production migration</span><span className="text-[10px] text-emerald-300">● SYNC SUCCEEDED</span></div>
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                  <div className="border border-blue-300/30 bg-blue-400/10 p-3"><Database size={19} className="text-blue-300"/><div className="mt-3 text-xs font-semibold">PostgreSQL</div><div className="mt-1 text-[10px] text-slate-400">Source</div></div>
                  <ArrowRight size={18} className="text-blue-300"/>
                  <div className="border border-cyan-300/30 bg-cyan-400/10 p-3"><Database size={19} className="text-cyan-300"/><div className="mt-3 text-xs font-semibold">Warehouse</div><div className="mt-1 text-[10px] text-slate-400">Destination</div></div>
                </div>
                <div className="mt-5 flex items-center justify-between text-[10px] text-slate-400"><span>Last run · 2 minutes ago</span><span>24 streams · 18.2k records</span></div>
                <div className="mt-2 h-1 bg-white/10"><div className="h-1 w-full bg-emerald-400"/></div>
              </div>
              <div className="mt-4 flex items-center justify-between text-[10px] text-slate-500"><span>WORKSPACE STATUS</span><span className="text-emerald-300">All systems operational</span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="platform" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="max-w-2xl"><div className="text-xs font-bold uppercase tracking-[.2em] text-blue-700">Built for data operations</div><h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">From connection setup to verified syncs.</h2><p className="mt-4 leading-7 text-slate-600">A focused workspace for the operational work around moving data—not another opaque connector dashboard.</p></div>
        <div className="mt-12 grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-3">
          {features.map(({icon: Icon,title,text}, index) => <article key={title} className="bg-white p-7 sm:p-9"><div className="flex h-11 w-11 items-center justify-center border border-blue-200 bg-blue-50 text-blue-700"><Icon size={21}/></div><div className="mt-8 text-xs font-bold tracking-widest text-slate-400">0{index+1}</div><h3 className="mt-2 text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{text}</p></article>)}
        </div>
      </section>

      <footer className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <span>© {new Date().getFullYear()} ArcticShift. Data movement, made operational.</span>
          <Link href="/auth/login?returnTo=/dashboard" className="font-semibold text-blue-700 hover:text-blue-900">Sign in to your workspace <ArrowUpRight size={13} className="inline"/></Link>
        </div>
      </footer>
    </main>
  );
}
