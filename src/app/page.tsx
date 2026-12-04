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
      <header className="absolute inset-x-0 top-0 z-30 border-b border-white/10 bg-[#111116]/70 backdrop-blur-sm">
        <div className="mx-auto flex h-[62px] max-w-[1500px] items-center justify-between gap-6 px-5 lg:px-8">
          <Link href="/" aria-label="ArcticShift home" className="flex shrink-0 items-center gap-2 text-white"><span className="flex h-8 w-8 items-center justify-center bg-gradient-to-br from-cyan-300 to-blue-600 text-sm font-black text-[#101116]">A</span><span className="text-[15px] font-bold tracking-[-.04em]">ARCTICSHIFT</span></Link>
          <nav className="hidden items-center gap-7 text-[12px] font-semibold text-white/75 md:flex"><a href="#platform" className="transition hover:text-white">Platform <span className="ml-1 text-white/40">⌄</span></a><a href="#how-it-works" className="transition hover:text-white">Solutions <span className="ml-1 text-white/40">⌄</span></a><a href="#security" className="transition hover:text-white">Security</a><a href="#resources" className="transition hover:text-white">Resources <span className="ml-1 text-white/40">⌄</span></a></nav>
          <div className="flex shrink-0 items-center gap-4 text-[12px] font-semibold"><Link href="/docs" className="hidden text-white/75 transition hover:text-white sm:inline">Documentation</Link><Link href="/auth/login?returnTo=/dashboard" className="hidden text-white/75 transition hover:text-white sm:inline">Sign in</Link><Link href="/auth/login?returnTo=/dashboard" className="bg-white px-4 py-2.5 text-[#111116] transition hover:bg-cyan-100">Open workspace <ArrowUpRight size={13} className="ml-1 inline"/></Link></div>
        </div>
      </header>

      <section className="relative isolate min-h-[680px] overflow-hidden bg-[#111116] text-white">
        <div className="absolute inset-0 -z-30 bg-cover bg-center" style={{backgroundImage:"url('/images/arcticshift-hero-bg.jpg')"}}/>
        <div className="absolute inset-0 -z-20 bg-[#111116]/85"/>
        <div className="absolute inset-0 -z-10 opacity-30" style={{backgroundImage:"radial-gradient(ellipse at 50% 42%, transparent 0%, rgba(10,10,14,.35) 65%, #111116 100%), linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)",backgroundSize:"100% 100%, 112px 112px, 112px 112px"}}/>
        <div className="pointer-events-none absolute inset-y-[62px] left-1/2 hidden w-[min(670px,90vw)] -translate-x-1/2 border-x border-white/[.09] md:block"/>
        <div className="relative mx-auto min-h-[610px] max-w-[1500px] px-5 pb-16 pt-28 lg:px-8 lg:pt-32">
          <div className="mx-auto w-full max-w-[670px] md:ml-[31%] md:mr-0">
            <div className="mb-6 text-[10px] font-bold uppercase tracking-[.24em] text-cyan-300">ARCTICSHIFT / DATA INTEGRATION</div>
            <h1 className="max-w-[700px] text-[clamp(2.8rem,5.2vw,5.25rem)] font-semibold leading-[.99] tracking-[-.065em] text-white">Move data with confidence. <span className="text-white/55">From source to production.</span></h1>
            <p className="mt-7 max-w-[390px] text-[14px] leading-[1.55] text-white/65 sm:text-[15px]">Connect your databases, shape reliable pipelines, and keep every data movement in view.</p>
            <Link href="/auth/login?returnTo=/dashboard" className="mt-8 flex h-[46px] w-[225px] items-center justify-between border border-white/20 bg-gradient-to-r from-orange-500/80 to-fuchsia-700/80 px-4 text-[12px] font-bold text-white transition hover:brightness-110">Start building with ArcticShift <ArrowRight size={15}/></Link>
          </div>
          <div className="pointer-events-none absolute bottom-[72px] left-[12%] hidden w-[225px] border border-white/10 bg-[#29292f]/90 p-4 shadow-2xl md:block"><div className="text-[8px] font-bold tracking-[.18em] text-white/40">PIPELINE / ACTIVITY</div><div className="mt-4 text-[12px] font-semibold text-white">Every sync, one clear view</div><div className="mt-2 text-[10px] leading-4 text-white/50">Inspect runs, throughput and outcomes across your workspace.</div></div>
          <div className="pointer-events-none absolute bottom-[160px] right-[9%] hidden w-[225px] border border-white/10 bg-[#29292f]/90 p-4 shadow-2xl md:block"><div className="text-[8px] font-bold tracking-[.18em] text-cyan-300/70">SOURCE → DESTINATION</div><div className="mt-4 text-[12px] font-semibold text-white">A connected data stack</div><div className="mt-2 flex items-center gap-2 text-[10px] text-white/55"><Database size={13}/> PostgreSQL <ArrowRight size={12}/> BigQuery</div></div>
          <div className="absolute bottom-10 left-5 hidden -rotate-90 origin-bottom-left text-[8px] font-semibold tracking-[.25em] text-white/30 lg:block">DATA IN MOTION · ARCTICSHIFT</div>
        </div>
        <div className="border-t border-white/10 bg-[#111116]/75"><div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-6 text-[11px] font-bold tracking-[.18em] text-white/45 lg:px-8"><span className="text-[9px] tracking-[.2em] text-white/30">CONNECT YOUR STACK</span><span>POSTGRESQL</span><span>MYSQL</span><span>BIGQUERY</span><span>SNOWFLAKE</span><span>AMAZON S3</span><span>AZURE</span><span>GOOGLE CLOUD</span></div></div>
      </section>

      <section id="platform" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="max-w-2xl"><div className="text-xs font-bold uppercase tracking-[.2em] text-blue-700">The ArcticShift platform</div><h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Everything around the sync, in one place.</h2><p className="mt-4 leading-7 text-slate-600">A clear operational layer for managing the systems, configurations, and jobs that move your data.</p></div>
        <div className="mt-12 grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-3">{capabilities.map(({icon:Icon,eyebrow,title,body})=><article key={title} className="bg-white p-7 transition hover:bg-[#f8faff] sm:p-9"><div className="flex h-11 w-11 items-center justify-center border border-blue-200 bg-blue-50 text-blue-700"><Icon size={21}/></div><div className="mt-8 text-[10px] font-bold tracking-[.18em] text-blue-700">{eyebrow}</div><h3 className="mt-3 text-xl font-semibold tracking-tight">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{body}</p></article>)}</div>
      </section>

      <section id="how-it-works" className="border-y border-slate-200 bg-[#f5f8fd]"><div className="mx-auto max-w-7xl px-5 py-20 lg:px-8"><div className="max-w-2xl"><div className="text-xs font-bold uppercase tracking-[.2em] text-blue-700">How it works</div><h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">From first connection to verified data.</h2></div><div className="mt-12 grid gap-8 md:grid-cols-3">{steps.map(([title,body],i)=><div key={title} className="border-t-2 border-blue-700 pt-5"><div className="text-xs font-bold tracking-widest text-blue-700">STEP 0{i+1}</div><h3 className="mt-4 text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{body}</p></div>)}</div></div></section>

      <section id="security" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24"><div><div className="text-xs font-bold uppercase tracking-[.2em] text-blue-700">Security and governance</div><h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Keep credentials protected. Keep operations visible.</h2><p className="mt-5 max-w-xl leading-7 text-slate-600">ArcticShift keeps data service credentials on the server and encrypts stored secrets. Project-scoped integrations and pipeline activity help teams understand what is connected and what is running.</p></div><div className="border border-slate-200 bg-white p-7"><div className="flex items-center gap-3"><ShieldCheck size={22} className="text-blue-700"/><span className="font-semibold">Operational safeguards</span></div><ul className="mt-6 space-y-4 text-sm text-slate-600"><li className="flex gap-3"><CheckCircle2 size={17} className="shrink-0 text-emerald-600"/> Encrypted data service installation credentials</li><li className="flex gap-3"><CheckCircle2 size={17} className="shrink-0 text-emerald-600"/> Workspace-scoped project and integration access</li><li className="flex gap-3"><CheckCircle2 size={17} className="shrink-0 text-emerald-600"/> Explicit stream and replication configuration</li><li className="flex gap-3"><CheckCircle2 size={17} className="shrink-0 text-emerald-600"/> Audit events for important workspace actions</li></ul></div></section>

      <section id="resources" className="bg-[#101b2c] text-white"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 md:flex-row md:items-center md:justify-between lg:px-8"><div><div className="text-xs font-bold uppercase tracking-[.2em] text-blue-300">Ready to get started?</div><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Make your next migration a managed process.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">Create a workspace, connect your data systems, and build your first pipeline with ArcticShift.</p></div><Link href="/auth/login?returnTo=/dashboard" className="inline-flex shrink-0 items-center justify-center gap-3 bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-blue-500">Open ArcticShift <ArrowRight size={16}/></Link></div></section>

      <footer className="border-t border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8"><div className="flex items-center gap-3"><Image src="/arcticshift-horizontal-color.svg" alt="ArcticShift" width={130} height={38}/><span>Data movement, made operational.</span></div><div className="flex gap-5"><Link href="/auth/login?returnTo=/dashboard" className="font-semibold text-blue-700 hover:text-blue-900">Sign in <ArrowUpRight size={12} className="inline"/></Link><span>© {new Date().getFullYear()} ArcticShift</span></div></div></footer>
    </main>
  );
}
