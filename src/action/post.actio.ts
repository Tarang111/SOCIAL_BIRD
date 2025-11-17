"use server";

import prisma from "@/lib/prisma";
import { auth, currentUser } from "@clerk/nextjs/server";
import { getDbUserId, getUserById } from "./user.actio";
import { revalidatePath } from "next/cache";
import { UTApi } from "uploadthing/server";

const utapi = new UTApi();

export default async function Createpostindb(formData: FormData) {
  try {
    const userId = await getDbUserId();
    if (!userId) {
      return { success: false, message: "User not found" };
    }

    const content = formData.get("content") as string | null;
    const imageUrl = formData.get("imageUrl") as string | null;
    const imageKey = formData.get("imageKey") as string | null;

    // Validation — allow image-only OR text-only OR both
    if (!content || !imageUrl) {
      return { success: false, message: "Write something or upload an image." };
    }

    const newPost = await prisma.post.create({
      data: {
        content: content || "",
        image: imageUrl || null,
        imageKey: imageKey || null,
        authorId: userId,
      },
    });

    revalidatePath("/");

    return { success: true, message: "Post published", post: newPost };
  } catch (error) {
    console.error("Createpost error:", error);
    return { success: false, message: "Some error occurred" };
  }
}

export async function getAllPost() {
  try {
    const res = await prisma.post.findMany({
      select: {
        id: true,
        author: true,
        image: true,
        content: true,
        createdAt: true,
        _count: {
          select: {
            likes: true,
            comments: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res;
  } catch (error) {
    return [];
  }
}

export async function likepost(postid: string, ownerid: string) {
  try {
    const userId = await getDbUserId();

    if (!userId) {
      return { message: "Login first", success: false };
    }
    const existinglike = await prisma.like.findUnique({
      where: {
        userId_postId: {
          userId: userId,
          postId: postid,
        },
      },
    });
    if (existinglike) {
      await prisma.like.delete({
        where: {
          userId_postId: {
            userId: userId,
            postId: postid,
          },
        },
      });
      revalidatePath("/");
      return { success: true, message: "Post disliked Successfully", isliked: false };
    } else {
      await prisma.$transaction([
        prisma.like.create({
          data: {
            userId: userId,
            postId: postid,
          },
        }),
        prisma.notification.create({
          data: {
            type: "LIKE",
            creatorId: userId,
            postId: postid,
            userId: ownerid,
          },
        }),
      ]);
      revalidatePath("/");
      return { success: true, message: "Post liked Successfully", isliked: true };
    }
  } catch (error) {
    console.error("Error in likepost:", error);
    return { message: "Error occurred", success: false };
  }
}

export async function fetchlikeresult(postid: string) {
  try {
    const userId = await getDbUserId();

    if (!userId) {
      return { message: "Login first", success: false };
    }
    const existinglike = await prisma.like.findUnique({
      where: {
        userId_postId: {
          userId: userId,
          postId: postid,
        },
      },
    });
    if (existinglike) {
      return { isliked: true };
    } else {
      return { isliked: false };
    }
  } catch (error) {
    console.error("Error in fetchlikeresult:", error);
    return { message: "Error occurred", success: false };
  }
}


export async function deletePost(postid: string) {
  try {
   
    const post = await prisma.post.findUnique({
      where: { id: postid },
      select: { imageKey: true },
    });

    if (!post) {
      return { message: "Post not found", success: false };
    }

   
    if (post.imageKey) {
      await utapi.deleteFiles(post.imageKey);
    }

    
    await prisma.post.delete({
      where: { id: postid },
    });

    revalidatePath("/");

    return { message: "Post Deleted Successfully", success: true };
  } catch (error) {
    console.log(error);
    return { message: "Some error occurred", success: false };
  }
}
