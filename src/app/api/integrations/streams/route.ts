import {requireOrg} from '@/lib/auth';
import {db} from '@/lib/db';
import {engineFor} from '@/lib/airbyte/client';
import {NextResponse} from 'next/server';

export async function GET(req:Request){
  const a=await requireOrg(); if(a.error)return a.error;
  const u=new URL(req.url);
  const sourceId=u.searchParams.get('sourceIntegrationId');
  const destinationId=u.searchParams.get('destinationIntegrationId');
  if(!sourceId||!destinationId)return NextResponse.json({error:{message:'Source and destination are required'}},{status:400});
  const [source,destination]=await Promise.all([
    db.integration.findFirst({where:{id:sourceId,organizationId:a.org.id,direction:'SOURCE'},include:{installation:true}}),
    db.integration.findFirst({where:{id:destinationId,organizationId:a.org.id,direction:'DESTINATION'}})
  ]);
  if(!source||!destination||source.installationId!==destination.installationId)return NextResponse.json({error:{message:'Choose source and destination resources from the same installation'}},{status:400});
  if(!source.installation.workspaceId)return NextResponse.json({error:{message:'The installation needs a workspace ID'}},{status:400});
  try{
    const c=await engineFor(a.org.id,source.installationId);
    const result=await c.request<Record<string,unknown>>('streams?sourceId='+encodeURIComponent(source.externalResourceId)+'&destinationId='+encodeURIComponent(destination.externalResourceId)+(u.searchParams.get('refresh')==='true'?'&ignoreCache=true':''));
    return NextResponse.json({streams:result,origin:'live'});
  }catch(e){return NextResponse.json({error:{message:e instanceof Error?e.message:'Stream discovery failed'}},{status:502});}
}
