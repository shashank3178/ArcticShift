import {requireOrg,writers} from '@/lib/auth';
import {db} from '@/lib/db';
import {encrypt} from '@/lib/crypto';
import {installationSchema} from '@/lib/validation';
import {NextResponse} from 'next/server';

function normalizeBaseUrl(value:string){
  const trimmed=value.trim().replace(/\/+$/,'');
  const url=new URL(trimmed);
  if(url.protocol!=='https:'&&url.hostname!=='localhost')throw new Error('HTTPS is required for self-managed Airbyte outside localhost.');
  const path=url.pathname.replace(/\/+$/,'');
  if(path.endsWith('/api/public/v1'))return url.toString().replace(/\/+$/,'');
  if(path===''||path==='/')return url.origin+'/api/public/v1';
  throw new Error('Use the Airbyte API base URL ending in /api/public/v1, or provide the Airbyte console origin.');
}
export async function GET(){
  const a=await requireOrg();if(a.error)return a.error;
  const installations=await db.engineInstallation.findMany({where:{organizationId:a.org.id},select:{id:true,name:true,deploymentType:true,baseUrl:true,workspaceId:true,enabled:true,lastHealthCheck:true,lastSuccessAt:true,createdAt:true}});
  return NextResponse.json({installations});
}
export async function POST(req:Request){
  const a=await requireOrg(writers);if(a.error)return a.error;
  const p=installationSchema.safeParse(await req.json());
  if(!p.success)return NextResponse.json({error:{message:'Invalid installation',issues:p.error.flatten()}},{status:400});
  if(!p.data.workspaceId)return NextResponse.json({error:{message:'Workspace ID is required for connector discovery and migration'}},{status:400});
  let baseUrl='https://api.airbyte.com/v1';
  try{if(p.data.deploymentType==='SELF_MANAGED')baseUrl=normalizeBaseUrl(p.data.baseUrl);}
  catch(e){return NextResponse.json({error:{message:e instanceof Error?e.message:'Invalid API base URL'}},{status:400});}
  const installation=await db.engineInstallation.create({data:{organizationId:a.org.id,name:p.data.name,deploymentType:p.data.deploymentType,baseUrl,workspaceId:p.data.workspaceId,encryptedClientId:encrypt(p.data.clientId),encryptedClientSecret:encrypt(p.data.clientSecret)}});
  return NextResponse.json({installation:{id:installation.id,name:installation.name,baseUrl:installation.baseUrl}},{status:201});
}
