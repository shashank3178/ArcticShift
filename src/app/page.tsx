import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Boxes, Database, GitBranch, ShieldCheck, Workflow, Activity, CheckCircle2 } from 'lucide-react';

const capabilities = [
  { icon: Database, eyebrow: '01 / CONNECT', title: 'Bring every data system into view', body: 'Connect PostgreSQL databases and other supported data systems through a single, organized workspace.' },
  { icon: Workflow, eyebrow: '02 / ORCHESTRATE', title: 'Build migrations with intent', body: 'Choose streams, replication modes, destination namespaces, and schedules before a sync begins.' },
  { icon: Activity, eyebrow: '03 / OBSERVE', title: 'Know what happened', body: 'Track pipeline activity and job outcomes, then investigate issues from one operational surface.' },
];

const steps = [
  ['Connect', 'Register an data service installation and securely configure your source and destination.'],
  ['Configure', 'Discover schemas, select streams, and decide how each table should be replicated.'],
  ['Move data', 'Run the sync, inspect the job, and verify the destination before scheduling ongoing work.'],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-950">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 lg:px-8">
          <Link href="/" aria-label="ArcticShift home" className="shrink-0"><Image src="/arcticshift-horizontal-color.svg" alt="ArcticShift" width={168} height={50} priority /></Link>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-700 lg:flex">
            <a href="#platform" className="hover:text-blue-700">Platform</a><a href="#how-it-works" className="hover:text-blue-700">How it works</a><a href="#security" className="hover:text-blue-700">Security</a><a href="#resources" className="hover:text-blue-700">Resources</a>
          </nav>
          <div className="flex items-center gap-2"><Link href="/auth/login?returnTo=/dashboard" className="hidden px-3 py-2 text-sm font-semibold text-slate-700 hover:text-blue-700 sm:inline-flex">Sign in</Link><Link href="/auth/login?returnTo=/dashboard" className="inline-flex items-center gap-2 bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800">Open workspace <ArrowUpRight size={15}/></Link></div>
        </div>
      </header>

      <section className="relative isolate border-b border-slate-200 bg-[#f4f7fc]">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-70" style={{backgroundImage:'linear-gradient(rgba(36,88,211,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(36,88,211,.055) 1px, transparent 1px)',backgroundSize:'48px 48px'}}/>
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-28">
          <div>
            <div className="inline-flex items-center gap-2 border border-blue-200 bg-white px-3 py-2 text-[11px] font-bold uppercase tracking-[.16em] text-blue-800"><span className="h-2 w-2 bg-blue-700"/> The data integration platform</div>
            <h1 className="mt-7 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-.055em] sm:text-6xl lg:text-[4.5rem]">Move data with <span className="text-blue-700">clarity and control.</span></h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">Connect databases, configure reliable pipelines, and monitor every sync. ArcticShift brings the operational work of data movement into one focused workspace.</p>
            <div className="mt-9 flex flex-wrap gap-3"><Link href="/auth/login?returnTo=/dashboard" className="inline-flex items-center gap-3 bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white hover:bg-blue-800">Get started <ArrowRight size={16}/></Link><a href="#platform" className="inline-flex items-center gap-2 border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 hover:border-slate-500">Explore the platform</a></div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-xs font-semibold text-slate-600"><span className="flex items-center gap-2"><ShieldCheck size={15} className="text-blue-700"/> Encrypted credentials</span><span className="flex items-center gap-2"><GitBranch size={15} className="text-blue-700"/> Stream-level control</span><span className="flex items-center gap-2"><Activity size={15} className="text-blue-700"/> Job visibility</span></div>
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 border border-blue-200"/>
            <div className="relative border border-slate-800 bg-[#101b2c] p-5 text-white shadow-2xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4"><div><div className="text-[10px] font-bold uppercase tracking-[.2em] text-blue-300">ArcticShift / Workspace</div><div className="mt-1 text-sm font-semibold">Migration overview</div></div><span className="border border-blue-300/30 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-200">Illustrative view</span></div>
              <div className="mt-5 grid grid-cols-3 gap-2">{[['01','Projects'],['02','Integrations'],['03','Pipelines']].map(([n,l])=><div key={l} className="border border-white/10 bg-white/[.04] p-3"><div className="text-2xl font-semibold">{n}</div><div className="mt-1 text-[10px] text-slate-400">{l}</div></div>)}</div>
              <div className="mt-5 border border-white/10 p-4"><div className="flex items-center justify-between"><span className="text-xs font-semibold">Database migration</span><span className="text-[10px] text-emerald-300">CONFIGURATION PREVIEW</span></div><div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3"><div className="border border-blue-300/30 bg-blue-400/10 p-3"><Database size={20} className="text-blue-300"/><div className="mt-3 text-xs font-semibold">PostgreSQL</div><div className="mt-1 text-[10px] text-slate-400">Source</div></div><ArrowRight size={18} className="text-blue-300"/><div className="border border-cyan-300/30 bg-cyan-400/10 p-3"><Database size={20} className="text-cyan-300"/><div className="mt-3 text-xs font-semibold">PostgreSQL</div><div className="mt-1 text-[10px] text-slate-400">Destination</div></div></div><div className="mt-5 space-y-3"><div className="flex items-center justify-between text-[10px] text-slate-400"><span>STREAM CONFIGURATION</span><span>3 example streams</span></div>{['customers','orders','products'].map((name)=><div key={name} className="flex items-center justify-between border-t border-white/10 pt-2 text-xs"><span className="flex items-center gap-2"><CheckCircle2 size={13} className="text-emerald-300"/>{name}</span><span className="text-slate-400">Full refresh · Append</span></div>)}</div></div>
              <div className="mt-4 flex items-center justify-between text-[10px] text-slate-500"><span>PRODUCT CONCEPT</span><span>Not live customer data</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-5 py-7 text-xs font-semibold text-slate-500 lg:px-8"><span className="uppercase tracking-[.16em]">Designed for practical data operations</span><span className="flex items-center gap-2"><Database size={15}/> Database migrations</span><span className="flex items-center gap-2"><Boxes size={15}/> Connector management</span><span className="flex items-center gap-2"><Workflow size={15}/> Pipeline orchestration</span><span className="flex items-center gap-2"><ShieldCheck size={15}/> Secure configuration</span></div></section>

      <section id="platform" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="max-w-2xl"><div className="text-xs font-bold uppercase tracking-[.2em] text-blue-700">The ArcticShift platform</div><h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Everything around the sync, in one place.</h2><p className="mt-4 leading-7 text-slate-600">A clear operational layer for managing the systems, configurations, and jobs that move your data.</p></div>
        <div className="mt-12 grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-3">{capabilities.map(({icon:Icon,eyebrow,title,body})=><article key={title} className="bg-white p-7 transition hover:bg-[#f8faff] sm:p-9"><div className="flex h-11 w-11 items-center justify-center border border-blue-200 bg-blue-50 text-blue-700"><Icon size={21}/></div><div className="mt-8 text-[10px] font-bold tracking-[.18em] text-blue-700">{eyebrow}</div><h3 className="mt-3 text-xl font-semibold tracking-tight">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{body}</p></article>)}</div>
      </section>

      <section id="how-it-works" className="border-y border-slate-200 bg-[#f5f8fd]"><div className="mx-auto max-w-7xl px-5 py-20 lg:px-8"><div className="max-w-2xl"><div className="text-xs font-bold uppercase tracking-[.2em] text-blue-700">How it works</div><h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">From first connection to verified data.</h2></div><div className="mt-12 grid gap-8 md:grid-cols-3">{steps.map(([title,body],i)=><div key={title} className="border-t-2 border-blue-700 pt-5"><div className="text-xs font-bold tracking-widest text-blue-700">STEP 0{i+1}</div><h3 className="mt-4 text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{body}</p></div>)}</div></div></section>

      <section id="security" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24"><div><div className="text-xs font-bold uppercase tracking-[.2em] text-blue-700">Security and governance</div><h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Keep credentials protected. Keep operations visible.</h2><p className="mt-5 max-w-xl leading-7 text-slate-600">ArcticShift keeps data service credentials on the server and encrypts stored secrets. Project-scoped integrations and pipeline activity help teams understand what is connected and what is running.</p></div><div className="border border-slate-200 bg-white p-7"><div className="flex items-center gap-3"><ShieldCheck size={22} className="text-blue-700"/><span className="font-semibold">Operational safeguards</span></div><ul className="mt-6 space-y-4 text-sm text-slate-600"><li className="flex gap-3"><CheckCircle2 size={17} className="shrink-0 text-emerald-600"/> Encrypted data service installation credentials</li><li className="flex gap-3"><CheckCircle2 size={17} className="shrink-0 text-emerald-600"/> Organization-scoped project and integration access</li><li className="flex gap-3"><CheckCircle2 size={17} className="shrink-0 text-emerald-600"/> Explicit stream and replication configuration</li><li className="flex gap-3"><CheckCircle2 size={17} className="shrink-0 text-emerald-600"/> Audit events for important workspace actions</li></ul></div></section>

      <section id="resources" className="bg-[#101b2c] text-white"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 md:flex-row md:items-center md:justify-between lg:px-8"><div><div className="text-xs font-bold uppercase tracking-[.2em] text-blue-300">Ready to get started?</div><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Make your next migration a managed process.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">Create a workspace, connect your data systems, and build your first pipeline with ArcticShift.</p></div><Link href="/auth/login?returnTo=/dashboard" className="inline-flex shrink-0 items-center justify-center gap-3 bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-blue-500">Open ArcticShift <ArrowRight size={16}/></Link></div></section>

      <footer className="border-t border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8"><div className="flex items-center gap-3"><Image src="/arcticshift-horizontal-color.svg" alt="ArcticShift" width={130} height={38}/><span>Data movement, made operational.</span></div><div className="flex gap-5"><Link href="/auth/login?returnTo=/dashboard" className="font-semibold text-blue-700 hover:text-blue-900">Sign in <ArrowUpRight size={12} className="inline"/></Link><span>© {new Date().getFullYear()} ArcticShift</span></div></div></footer>
    </main>
  );
}
