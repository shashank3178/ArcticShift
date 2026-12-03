import {requireOrg,writers} from '@/lib/auth';
import {db} from '@/lib/db';
import {engineFor} from '@/lib/airbyte/client';
import {NextResponse} from 'next/server';

type WorkspaceList={data?:Array<{workspaceId?:string;workspace_id?:string;id?:string}>;next?:string};
export async function POST(_r:Request,{params}:{params:Promise<{id:string}>}){
  const a=await requireOrg(writers);if(a.error)return a.error;
  const {id}=await params;
  const installation=await db.engineInstallation.findFirst({where:{id,organizationId:a.org.id,enabled:true}});
  if(!installation)return NextResponse.json({ok:false,error:'Installation not found or disabled'},{status:404});
  try{
    const c=await engineFor(a.org.id,id);
    const workspaces=await c.request<WorkspaceList>('workspaces?limit=100');
    const accessible=workspaces.data??[];
    const found=accessible.some(w=>(w.workspaceId??w.workspace_id??w.id)===installation.workspaceId);
    if(!found)throw new Error('Credentials are valid, but the configured workspace is not accessible to this Airbyte application. Check the workspace ID and application permissions.');
    await db.engineInstallation.updateMany({where:{id,organizationId:a.org.id},data:{lastHealthCheck:new Date(),lastSuccessAt:new Date()}});
    return NextResponse.json({ok:true,workspaceVerified:true,workspaceCount:accessible.length,checkedAt:new Date().toISOString()});
  }catch(e){
    await db.engineInstallation.updateMany({where:{id,organizationId:a.org.id},data:{lastHealthCheck:new Date()}});
    return NextResponse.json({ok:false,error:e instanceof Error?e.message:'Connectivity check failed'},{status:502});
  }
}
