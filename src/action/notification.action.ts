"use server";

import prisma from "@/lib/prisma";
import { getDbUserId } from "./user.actio";

export default async function fetch_notification() {
    try {
           const userId=await getDbUserId()
           if(!userId) return []
          const notify=await prisma.notification.findMany({
            where:{
                userId:userId,
                read:false

            },
            include:{
                creator:{
                    select:{
                        name:true,
                        image:true,
                        id:true
                    }
                },
                post:{
                   select:{
                    image:true,
                    content:true
                   }
                }
            }
          })
          return notify
    } catch (error) {
        return []
    }
    
}
export  async function fetch_notification_no() {
    try {
           const userId=await getDbUserId()
           if(!userId) return 0
          const notify=await prisma.notification.findMany({
            where:{
                userId:userId,
                read:false

            },
           
          })
          return notify.length
    } catch (error) {
        return 0
    }
    
}
export async function mark_as_read() {
    try {
              const userId=await getDbUserId()
           if(!userId) return {message:"Login first",success:false}
       return await prisma.notification.updateMany({
            where:{
              userId:userId
            },
            data:{
              read:true
            }
        })
    } catch (error) {
        console.log(error);
        
    }
    
}