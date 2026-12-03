import {requireOrg,writers} from '@/lib/auth';
import {db} from '@/lib/db';
import {engineFor} from '@/lib/airbyte/client';
import {NextResponse} from 'next/server';

export async function POST(_req:Request,{params}:{params:Promise<{id:string}>}){
 const a=await requireOrg(writers);if(a.error)return a.error;
 const {id}=await params;
 const pipeline=await db.pipeline.findFirst({where:{id,organizationId:a.org.id},include:{source:{select:{installationId:true}},destination:{select:{installationId:true}}}});
 if(!pipeline)return NextResponse.json({error:{message:'Pipeline not found'}},{status:404});
 if(pipeline.source.installationId!==pipeline.destination.installationId)return NextResponse.json({error:{message:'Pipeline resources are not on the same installation'}},{status:400});
 try{
  const client=await engineFor(a.org.id,pipeline.source.installationId);
  const external=await client.request<{jobId:string|number;status?:string;jobType?:string}>('jobs',{method:'POST',body:JSON.stringify({connectionId:pipeline.externalConnectionId,jobType:'sync'})});
  if(!external.jobId)throw new Error('Airbyte did not return a job ID');
  const job=await db.jobRun.create({data:{organizationId:a.org.id,pipelineId:pipeline.id,externalJobId:String(external.jobId),status:'PENDING',jobType:'sync'}});
  await db.pipeline.update({where:{id:pipeline.id},data:{status:'ACTIVE'}});
  return NextResponse.json({job},{status:201});
 }catch(e){return NextResponse.json({error:{message:e instanceof Error?e.message:'Could not start Airbyte sync'}},{status:502});}
}
