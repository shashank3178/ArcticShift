import {requireOrg} from '@/lib/auth';
import {db} from '@/lib/db';
import {engineFor} from '@/lib/airbyte/client';
import {NextResponse} from 'next/server';

function statusOf(v:string){const s=v.toLowerCase();if(s==='running')return 'RUNNING';if(s==='succeeded'||s==='success')return 'SUCCEEDED';if(s==='failed')return 'FAILED';if(s==='cancelled'||s==='canceled')return 'CANCELLED';if(s==='incomplete')return 'INCOMPLETE';if(s==='queued')return 'QUEUED';return 'PENDING';}
function dateOf(v:any){if(!v)return null;const d=typeof v==='number'?new Date(v<1e12?v*1000:v):new Date(v);return Number.isNaN(d.getTime())?null:d;}
export async function GET(_r:Request,{params}:{params:Promise<{id:string}>}){
 const a=await requireOrg();if(a.error)return a.error;
 const {id}=await params;
 const job=await db.jobRun.findFirst({where:{id,organizationId:a.org.id},include:{pipeline:{include:{source:{select:{installationId:true}}}}}});
 if(!job)return NextResponse.json({error:{message:'Job not found'}},{status:404});
 try{
  const c=await engineFor(a.org.id,job.pipeline.source.installationId);
  const remote=await c.request<Record<string,any>>('jobs/'+encodeURIComponent(job.externalJobId));
  const status=statusOf(String(remote.status??'pending'));
  const startedAt=dateOf(remote.startTime??remote.startedAt);
  const finishedAt=dateOf(remote.lastUpdatedAt??remote.finishedAt);
  const updated=await db.jobRun.update({where:{id:job.id},data:{status:status as any,startedAt:startedAt??job.startedAt,finishedAt:status==='RUNNING'||status==='PENDING'||status==='QUEUED'?null:finishedAt??job.finishedAt,duration:typeof remote.duration==='number'?Math.round(remote.duration):job.duration,errorSummary:remote.failureReason??remote.message??null}});
  return NextResponse.json({job:updated,remote,origin:'live'});
 }catch(e){return NextResponse.json({job,origin:'local_snapshot',warning:e instanceof Error?e.message:'Live status unavailable'});}
}
