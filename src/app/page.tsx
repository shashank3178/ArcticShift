import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Database, Workflow, Activity, ShieldCheck, CheckCircle2, GitBranch, Play, Layers3, Zap } from 'lucide-react';

const capabilities = [
  { icon: Database, eyebrow: '01 / CONNECT', title: 'Bring every data system into view', body: 'Connect PostgreSQL databases, warehouses, and cloud storage through one organized workspace.' },
  { icon: Workflow, eyebrow: '02 / ORCHESTRATE', title: 'Build migrations with intent', body: 'Discover schemas, select streams, choose replication modes, and configure schedules before a sync begins.' },
  { icon: Activity, eyebrow: '03 / OBSERVE', title: 'Know what happened', body: 'Follow pipeline activity, transferred rows and bytes, and job outcomes from one operational surface.' },
];

const platforms = ['POSTGRESQL', 'MYSQL', 'BIGQUERY', 'SNOWFLAKE', 'REDSHIFT', 'DATABRICKS', 'AMAZON S3', 'AZURE BLOB', 'GOOGLE CLOUD'];

function MiniActivity() {
  return <div className="relative flex h-full min-h-[150px] items-center justify-center overflow-hidden bg-[#17171c] bg-cover bg-center p-6 homepage-card-art"><div className="w-full max-w-[330px] border border-white/10 bg-[#222229] p-4 shadow-2xl"><div className="flex items-center justify-between border-b border-white/10 pb-3 text-[10px] text-white/55"><span>PIPELINE / CUSTOMER DATA</span><span className="text-emerald-400">● SYNC COMPLETE</span></div><div className="mt-5 grid grid-cols-3 gap-2">{[['SOURCE','PostgreSQL'],['STREAMS','12 selected'],['DESTINATION','BigQuery']].map(([k,v])=><div key={k} className="border border-white/10 bg-white/[.04] p-3"><div className="text-[8px] tracking-widest text-white/40">{k}</div><div className="mt-2 text-[11px] font-semibold text-white">{v}</div></div>)}</div><div className="mt-5 space-y-3">{[['creditscore','8,420 rows'],['purchase_history','11,580 rows']].map(([n,v])=><div key={n}><div className="flex justify-between text-[10px] text-white/65"><span>{n}</span><span>{v}</span></div><div className="mt-1 h-1.5 bg-white/10"><div className="h-full w-full bg-cyan-400"/></div></div>)}</div></div></div>;
}

function MiniPlatform() {
  return <div className="relative flex h-full min-h-[245px] items-center justify-center overflow-hidden bg-[#17171c] p-6"><div className="grid w-full max-w-[330px] grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-[#25252d] p-3">{[<Database key="d"/>,<GitBranch key="g"/>,<Layers3 key="l"/>,<Workflow key="w"/>,<Zap key="z"/>,<Activity key="a"/>].map((Icon,i)=><div key={i} className={'flex aspect-square items-center justify-center rounded-lg border border-white/5 '+(i===4?'bg-cyan-400 text-[#101116]':'bg-white/[.07] text-white/65')}><span>{Icon}</span></div>)}</div><div className="absolute bottom-5 right-5 border border-white/10 bg-[#303039] px-3 py-2 text-[9px] tracking-widest text-cyan-200">SOURCE → DESTINATION</div></div>;
}

export default function Home() {
  return <main className="min-h-screen overflow-hidden bg-[#f7f7f8] pt-[68px] text-[#17171b]">
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#111116]/95 shadow-[0_4px_24px_rgba(0,0,0,.18)] backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1500px] items-center justify-between gap-6 px-5 lg:px-8">
        <Link href="/" aria-label="ArcticShift home" className="flex shrink-0 items-center"><img src="https://res.cloudinary.com/ddtqsfyj/image/upload/v1796382766/arcticshift-inverse-2048.png" alt="ArcticShift" className="h-10 w-auto max-w-[205px] object-contain" /></Link>
        <div className="flex shrink-0 items-center gap-4 text-[12px] font-semibold"><Link href="/docs" className="hidden text-white/80 transition hover:text-white sm:inline">Documentation</Link><Link href="/auth/login?returnTo=/dashboard" className="hidden text-white/80 transition hover:text-white sm:inline">Sign in</Link><Link href="/auth/login?returnTo=/dashboard" className="bg-white px-4 py-2.5 text-[#111116] transition hover:bg-cyan-100">Open workspace <ArrowUpRight size={13} className="ml-1 inline"/></Link></div>
      </div>
    </header>

    <section className="relative isolate min-h-[680px] overflow-hidden bg-[#111116] text-white">
      <div className="absolute inset-0 -z-30 bg-cover bg-center" style={{backgroundImage:"url('/images/arcticshift-hero-bg.jpg')"}}/>
      <div className="absolute inset-0 -z-20 bg-[#111116]/85"/>
      <div className="absolute inset-0 -z-10 opacity-30" style={{backgroundImage:"radial-gradient(ellipse at 50% 42%, transparent 0%, rgba(10,10,14,.35) 65%, #111116 100%), linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)",backgroundSize:"100% 100%, 112px 112px, 112px 112px"}}/>
      <div className="pointer-events-none absolute inset-y-[68px] left-1/2 hidden w-[min(670px,90vw)] -translate-x-1/2 border-x border-white/[.09] md:block"/>
      <div className="relative mx-auto min-h-[610px] max-w-[1500px] px-5 pb-16 pt-32 lg:px-8 lg:pt-36">
        <div className="mx-auto w-full max-w-[670px] md:ml-[31%] md:mr-0">
          <div className="mb-6 text-[10px] font-bold uppercase tracking-[.24em] text-cyan-300">ARCTICSHIFT / DATA INTEGRATION</div>
          <h1 className="max-w-[700px] text-[clamp(2.8rem,5.2vw,5.25rem)] font-semibold leading-[.99] tracking-[-.065em] text-white">Move data with confidence. <span className="text-white/55">From source to production.</span></h1>
          <p className="mt-7 max-w-[390px] text-[14px] leading-[1.55] text-white/65 sm:text-[15px]">Connect your databases, shape reliable pipelines, and keep every data movement in view.</p>
          <Link href="/auth/login?returnTo=/dashboard" className="mt-8 flex h-[46px] w-[225px] items-center justify-between bg-gradient-to-r from-orange-500/80 to-fuchsia-700/80 px-4 text-[12px] font-bold text-white transition hover:brightness-110">Start building with ArcticShift <ArrowRight size={15}/></Link>
        </div>
        <div className="pointer-events-none absolute bottom-[72px] left-[12%] hidden w-[225px] border border-white/10 bg-[#29292f]/90 p-4 shadow-2xl md:block"><div className="text-[8px] font-bold tracking-[.18em] text-white/40">PIPELINE / ACTIVITY</div><div className="mt-4 text-[12px] font-semibold text-white">Every sync, one clear view</div><div className="mt-2 text-[10px] leading-4 text-white/50">Inspect runs, throughput and outcomes across your workspace.</div></div>
        <div className="pointer-events-none absolute top-[475px] right-[9%] hidden w-[225px] border border-white/10 bg-[#29292f]/90 p-4 shadow-2xl md:block"><div className="text-[8px] font-bold tracking-[.18em] text-cyan-300/70">SOURCE → DESTINATION</div><div className="mt-4 text-[12px] font-semibold text-white">A connected data stack</div><div className="mt-2 flex items-center gap-2 text-[10px] text-white/55"><Database size={13}/> PostgreSQL <ArrowRight size={12}/> BigQuery</div></div>
        <div className="absolute bottom-10 left-5 hidden -rotate-90 origin-bottom-left text-[8px] font-semibold tracking-[.25em] text-white/30 lg:block">DATA IN MOTION · ARCTICSHIFT</div>
      </div>
      <div className="absolute bottom-0 inset-x-0 border-t border-white/15 bg-[#101015]/55 py-4 backdrop-blur-sm">
        <div className="mx-auto mb-2 max-w-7xl px-5 text-[9px] font-bold tracking-[.22em] text-white/55">CONNECT YOUR STACK</div>
        <div className="platform-marquee"><div className="platform-track">{[...platforms,...platforms].map((p,i)=><span key={i} className="platform-word">{p}</span>)}</div></div>
      </div>
    </section>

    <section aria-label="ArcticShift product demonstration" className="bg-[#f0f0f2] px-5 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><div className="text-[10px] font-bold uppercase tracking-[.2em] text-[#697080]">SEE THE FLOW</div><h2 className="mt-3 text-3xl font-semibold tracking-[-.045em] sm:text-4xl">From connection to completed sync.</h2></div><span className="text-xs text-[#777780]">A quick look inside ArcticShift</span></div>
        <div className="relative mx-auto aspect-video w-full max-w-[60%] overflow-hidden border border-[#d4d4d9] max-lg:max-w-[88%] bg-[#111116] shadow-[0_24px_70px_rgba(20,20,30,.12)]">
          <video className="h-full w-full object-cover" src="/videos/arcticshift-demo.mp4" autoPlay muted loop playsInline poster="/images/arcticshift-demo-poster.jpg" aria-label="ArcticShift pipeline demonstration"/>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#101015]/85 via-transparent to-transparent"/>
          <div className="pointer-events-none absolute bottom-6 left-6 max-w-sm border border-white/15 bg-[#17171d]/90 p-4 text-white shadow-xl backdrop-blur-sm sm:bottom-9 sm:left-9 sm:p-5"><div className="text-[9px] font-bold tracking-[.2em] text-cyan-300">01 — CONNECT · CONFIGURE · RUN</div><div className="mt-2 text-lg font-semibold tracking-tight sm:text-xl">Your data pipeline, in a few clicks.</div><p className="mt-2 text-xs leading-5 text-white/65">Choose a source, map destination streams, and launch a sync — all from one workspace.</p></div>
          <div className="absolute right-5 top-5 flex items-center gap-2 border border-white/15 bg-black/40 px-3 py-2 text-[9px] font-semibold tracking-widest text-white/75"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400"/> PRODUCT WALKTHROUGH</div>
        </div>
        <p className="mt-3 text-[10px] text-[#85858d]">Add your generated seamless loop at <code>/public/videos/arcticshift-demo.mp4</code>. The player is configured to autoplay silently and loop.</p>
      </div>
    </section>

    <section id="platform" className="relative overflow-hidden bg-[#f7f7f8] px-5 py-16 lg:px-8 lg:py-20">
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#e7e8ed] blur-3xl"/>
      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-2xl"><div className="text-[10px] font-bold uppercase tracking-[.2em] text-[#53617a]">THE PLATFORM</div><h2 className="mt-4 text-3xl font-semibold tracking-[-.045em] sm:text-4xl">Everything around the sync, in one place.</h2><p className="mt-4 max-w-xl text-[15px] leading-7 text-[#626875]">Coordinate connections, control pipeline configuration, and understand every run — from initial discovery through ongoing replication. ArcticShift gives teams one operational view of the systems and jobs moving their data.</p></div>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          <article className="group overflow-hidden border border-[#d8d8dd] bg-white shadow-[0_8px_30px_rgba(20,20,30,.035)]"><div className="h-[130px] overflow-hidden"><MiniActivity/></div><div className="p-5"><div className="text-[9px] font-semibold tracking-[.2em] text-[#777780]">[ PIPELINE ORCHESTRATION ]</div><h3 className="mt-3 max-w-lg text-lg font-semibold leading-tight tracking-[-.035em]">Define how data moves from source to destination.</h3><p className="mt-2 max-w-xl text-xs leading-5 text-[#686d78]">Configure streams and replication behavior, run pipelines on demand, and inspect every execution with clear metrics.</p><Link href="/pipelines" className="mt-4 inline-flex items-center gap-2 text-[13px] font-semibold text-[#17171b] hover:text-blue-700">Explore pipeline management <ArrowRight size={15}/></Link></div></article>
          <article className="group overflow-hidden border border-[#d8d8dd] bg-white shadow-[0_8px_30px_rgba(20,20,30,.035)]"><div className="h-[130px] overflow-hidden"><MiniPlatform/></div><div className="p-4"><div className="text-[9px] font-semibold tracking-[.2em] text-[#777780]">[ CONNECTED DATA PLATFORM ]</div><h3 className="mt-3 max-w-lg text-lg font-semibold leading-tight tracking-[-.035em]">Your data infrastructure, brought into one place.</h3><p className="mt-2 max-w-xl text-xs leading-5 text-[#686d78]">Bring databases, warehouses, and cloud storage into a single workspace with project-scoped connections.</p><Link href="/integrations" className="mt-4 inline-flex items-center gap-2 text-[13px] font-semibold text-[#17171b] hover:text-blue-700">Explore integrations <ArrowRight size={15}/></Link></div></article>
          <article className="group overflow-hidden border border-[#d8d8dd] bg-white shadow-[0_8px_30px_rgba(20,20,30,.035)]"><div className="grid md:grid-cols-[.8fr_1.2fr]"><div className="flex min-h-[210px] items-center justify-center bg-[#e7e8ec] p-8"><div className="w-full max-w-sm border border-[#d0d1d7] bg-white p-5 shadow-sm"><div className="flex items-center gap-2 text-xs font-semibold"><ShieldCheck size={18} className="text-[#315f91]"/> SECURITY / GOVERNANCE</div><div className="mt-5 space-y-3">{['Encrypted connection credentials','Workspace-scoped access','Explicit stream configuration'].map(t=><div key={t} className="flex items-center gap-2 text-[11px] text-[#5f6570]"><CheckCircle2 size={14} className="text-emerald-600"/>{t}</div>)}</div></div></div><div className="p-5"><div className="text-[9px] font-semibold tracking-[.2em] text-[#777780]">[ SECURITY ]</div><h3 className="mt-3 text-lg font-semibold tracking-[-.035em]">Protection built into the data workflow.</h3><p className="mt-2 max-w-2xl text-xs leading-5 text-[#686d78]">ArcticShift keeps connection secrets server-side and encrypts stored credentials. Workspace-scoped projects and operational visibility help teams understand what is connected and what is running.</p><Link href="/docs" className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold">Learn about platform security <ArrowRight size={15}/></Link></div></div></article>
        </div>
      </div>
    </section>

    <section className="border-y border-[#d9d9de] bg-[#ececef] px-5 py-14 lg:px-8"><div className="mx-auto max-w-7xl"><div className="max-w-2xl"><div className="text-[10px] font-bold uppercase tracking-[.2em] text-[#53617a]">HOW IT WORKS</div><h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">From first connection to verified data.</h2></div><div className="mt-8 grid gap-4 md:grid-cols-3">{[['01','Connect','Register an installation and securely configure your source and destination.'],['02','Configure','Discover schemas, select streams, and decide how each table should be replicated.'],['03','Run and observe','Start the sync, inspect job metrics, and schedule ongoing data movement.']].map(([n,t,b])=><div key={n} className="homepage-how-card min-h-[210px] overflow-hidden bg-cover bg-center p-6 text-white shadow-[0_12px_32px_rgba(20,20,30,.12)]"><div className="text-[10px] font-bold tracking-widest text-cyan-200">STEP {n}</div><h3 className="mt-10 text-xl font-semibold tracking-tight">{t}</h3><p className="mt-2 max-w-xs text-sm leading-6 text-white/75">{b}</p></div>)}</div></div></section>

    <section className="bg-[#17171c] px-5 py-16 text-white lg:px-8"><div className="mx-auto flex max-w-7xl flex-col gap-7 md:flex-row md:items-center md:justify-between"><div><div className="text-[9px] font-bold uppercase tracking-[.22em] text-cyan-300">READY TO GET STARTED?</div><h2 className="mt-3 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Make your next migration a managed process.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-white/60">Create a workspace, connect your data systems, and build your first pipeline with ArcticShift.</p></div><Link href="/auth/login?returnTo=/dashboard" className="inline-flex shrink-0 items-center justify-center gap-3 bg-white px-6 py-3.5 text-sm font-semibold text-[#17171c] hover:bg-cyan-100">Open ArcticShift <ArrowRight size={16}/></Link></div></section>

    <footer className="border-t border-[#dedee2] bg-[#f7f7f8]"><div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-3 text-[11px] text-[#777780] sm:flex-row sm:items-center sm:justify-between lg:px-8"><div className="flex items-center gap-3"><Image src="/arcticshift-horizontal-color.svg" alt="ArcticShift" width={108} height={28}/><span className="border-l border-[#d5d5da] pl-3">Data movement, made operational.</span></div><nav aria-label="Footer" className="flex items-center gap-5"><Link href="/docs" className="hover:text-[#17171b]">Documentation</Link><Link href="/auth/login?returnTo=/dashboard" className="font-semibold text-[#2458d3] hover:text-blue-900">Sign in <ArrowUpRight size={11} className="inline"/></Link><span>© {new Date().getFullYear()} ArcticShift</span></nav></div></footer>
  </main>;
}
