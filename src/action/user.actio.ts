"use server";

import prisma from "@/lib/prisma";
import { auth, currentUser, getAuth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export default async function syncUser()
{
try {
      const {userId}=await auth()
      
      const user=await currentUser()
    
      
      if(!user||!userId)return;
       const existingUser = await prisma.user.findUnique({
      where: {
        clerkId: userId,
      },
    });

    if (existingUser) return existingUser;

    const dbUser = await prisma.user.create({
      data: {
        clerkId: userId,
        name: `${user.firstName || ""} ${user.lastName || ""}`,
        username: user.username ?? user.emailAddresses[0].emailAddress.split("@")[0],
        email: user.emailAddresses[0].emailAddress,
        image: user.imageUrl,
      },
    });

    return dbUser;
  } catch (error) {
    console.log("Error in syncUser", error);
  }
}

export  async function getUserById(clerkId:string)
{
   try {
         return await prisma.user.findUnique({
           where:{
              clerkId
           },
           include:{
            _count:{
             select:{
               followers:true,
              following:true
             }
            }
           }
         })
   } catch (error) {
       console.log(error);
       
   } 
   
}
export async function getUserProfileById(username: string) {
  try {
    return await prisma.user.findUnique({
      where: { username },
      include: {
        _count: {
          select: {
            followers: true,
            following: true,
            posts: true,
          },
        },

        /* ------------------------------ USER POSTS ------------------------------ */
        posts: {
          orderBy: { createdAt: "desc" },
          select: {
            id: true,
            content: true,   // ✅ content added
            image: true,     // ✅ image added
            createdAt: true,

            author: {
              select: {
                id: true,
                name: true,
                username: true,
                image: true,
              },
            },

            _count: {
              select: {
                likes: true,
                comments: true,
              },
            },
          },
        },

        /* ---------------------------- USER LIKED POSTS --------------------------- */
        likes: {
          orderBy: { createdAt: "desc" },
          include: {
            post: {
              select: {
                id: true,
                content: true,  // ✅ content added
                image: true,    // ✅ image added
                createdAt: true,

                author: {
                  select: {
                    id: true,
                    name: true,
                    username: true,
                    image: true,
                  },
                },

                _count: {
                  select: { likes: true, comments: true },
                },
              },
            },
          },
        },
      },
    });
   
  } catch (error) {
    console.log("Error in getUserProfileById:", error);
  }
}

export async function getDbUserId() {
  const { userId: clerkId } = await auth();
  if (!clerkId) return null;

  const user = await getUserById(clerkId);

  if (!user) return ("User not found");

  return user.id;
}

export async function getRandomUser() {
  const userId=await getDbUserId()
   if (!userId) {
    return []
  }
  try {
    const randomuser=await prisma.user.findMany({
      where:{
        AND:[
          {NOT:{id:userId}},
          {
            NOT:{
              followers:{
                some:{
                  followerId:userId
                }
              }
            }
          }
        ]
      },
      select:{
        id:true,
        name:true,
        username:true,
        image:true,
        _count:{
            select:{
              followers:true
            }
        }
      },
      take:3
      
    })
    return randomuser
    
  } catch (error) {
     console.error("Error getting random users:", error);
     return [];
  }
  
}

export async function followuser(targetUserId: string) {
  try {
    const userId = await getDbUserId();

    if (!userId) {
      return { message: "Login first", success: false };
    }

    if (userId === targetUserId) {
      return { message: "You cannot follow yourself", success: false };
    }

    const existingFollow = await prisma.follows.findUnique({
      where: {
        followerId_followingId: {
          followerId: userId,
          followingId: targetUserId,
        },
      },
    });

    // If already following -> unfollow
    if (existingFollow) {
      await prisma.follows.delete({
        where: {
          followerId_followingId: {
            followerId: userId,
            followingId: targetUserId,
          },
        },
      });
      return { message: "Unfollowed successfully", success: true, followed: false };
    }

    // Otherwise follow
    await prisma.$transaction([
      prisma.follows.create({
        data: {
          followerId: userId,        // ✅ YOU are the follower
          followingId: targetUserId, // ✅ They are the one you follow
        },
      }),
      prisma.notification.create({
        data: {
          type: "FOLLOW",
          userId: targetUserId,
          creatorId: userId,
        },
      }),
    ]);
      revalidatePath("/")
    return { message: "Followed successfully", success: true, followed: true };
  } catch (error) {
    console.error("Error in followuser:", error);
    return { message: "Error occurred", success: false };
  }
}
export async function checkfollow(id:string) {
      try {
            const userId=await getDbUserId()
            if(!userId) return {isfollowed:false}
            const existingFollow=await prisma.follows.findUnique({
               where:{
                followerId_followingId:{
                     followerId:userId,
                    followingId:id
                }
              
              }
            })
            if (existingFollow) {
               return {isfollowed:true}
            }
      } catch (error) {
        return {isfollowed:false}
      }
}
export async function updateUserProfile(data: {
  name: string;
  bio: string;
  website: string;
  location: string;
}) {
  try {
    const userId = await getDbUserId();
    if (!userId) return { success: false, message: "Not logged in" };

    const updated = await prisma.user.update({
      where: { id: userId },
      data,
    });

    return { success: true, user: updated };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Something went wrong" };
  }
}






