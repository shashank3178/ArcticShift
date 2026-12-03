import {requireOrg} from '@/lib/auth';
import {db} from '@/lib/db';
import {NextResponse} from 'next/server';

export async function GET(){
  const a=await requireOrg();
  if(a.error)return a.error;
  const jobs=await db.jobRun.findMany({
    where:{organizationId:a.org.id},
    include:{pipeline:{select:{id:true,name:true,project:{select:{id:true,name:true}}}}},
    orderBy:{createdAt:'desc'},
    take:100
  });
  return NextResponse.json({jobs});
}
