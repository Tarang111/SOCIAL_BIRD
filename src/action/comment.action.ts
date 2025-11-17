"use server";

import prisma from "@/lib/prisma";
import { getDbUserId } from "./user.actio";
import { revalidatePath } from "next/cache";

export default async function  addcomment(postid:string,comment:string,ownerid:string)
{
   const userId=await getDbUserId()
   if(!userId) return {success:false,message:"LOGIN TO COMMENT"}
   if(!comment)
   {
    return {success:false,message:"Please enter comment"}
   }
    try {
        await prisma.$transaction([
             prisma.comment.create({
                data:{
                    content:comment,
                    postId:postid,
                    authorId:userId,
                }
            }),
            prisma.notification.create({
                data:{
                    type:"COMMENT",
                    creatorId:userId,
                    postId:postid,
                    userId:ownerid
                }
            })

        ])
        revalidatePath("/")
        return {success:true,message:"Comment Published"}
    } catch (error) {
         console.log(error);
         return {success:false,message:"Try again later"}
         
    }
}


export async function fetchComment(postid:string) {
    try {
          const res=await prisma.comment.findMany({
            where:{
                postId:postid
            },
           include:{
              author:{
                select:{
                    id:true,
                    image:true,
                    name:true
                }
              }
           },
            orderBy: {
    createdAt: "desc",   // newest first
  },
          })
          return {success:true,comment:res}
    } catch (error) {
         console.log(error);
         
    }
    
}


export async function deleteComment(commentId: string) {
   await prisma.comment.delete({
    where: { id: commentId },
  });
  revalidatePath("/")
  return {success:true,message:"Deleted Succesfully"}

}


export async function editComment(commentId: string, newContent: string) {
  try {
    if (!newContent.trim()) {
      return { success: false, message: "Comment cannot be empty" };
    }

    const updated = await prisma.comment.update({
      where: { id: commentId },
      data: {
        content: newContent,
        // optional if you have updatedAt
      },
    });

    return { success: true, message: "Comment updated", updated };
  } catch (error) {
    console.log("EDIT ERROR:", error);
    return { success: false, message: "Failed to edit comment" };
  }
}