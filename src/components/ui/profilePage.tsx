"use client";

import React, { useEffect, useState } from "react";
import { Button } from "./button";
import { Skeleton } from "./skeleton";
import { Separator } from "./separator";
import Deletepost from "./Deletepost";
import Likepost from "./Likepost";
import Link from "next/link";
import Followuser from "./Followuser";
import { getUserProfileById, updateUserProfile } from "@/action/user.actio";
import toast from "react-hot-toast";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Followuserprofile from "./Followuserprofile";

export default function ProfilePage({
  username,
  userId,
}: {
  username: string;
  userId: string;
}) {
  const [user, setUser] = useState<any>(null);
  const [followers, setFollowers] = useState<number>(0);
  const [active, setactive] = useState("post");

  async function getUser() {
    try {
      const res = await getUserProfileById(username);
      setUser(res);
      setFollowers(res?._count?.followers || 0);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getUser();
  }, [username, active]);

  if (!user)
    return (
      <div className="flex flex-col gap-5">
        <p>Loading Profile...⏳🫠🤌🏻💗⏳</p>
        <Skeleton className="w-full h-[30px]" />
        <Skeleton className="w-full h-[30px]" />
        <Skeleton className="w-full h-[30px]" />
        <Skeleton className="w-full h-[30px]" />
        <Skeleton className="w-full h-[30px]" />
        <Skeleton className="w-full h-[30px]" />
      </div>
    );

  return (
    <div className="w-full border">
      <div className="md:w-[30%] w-[98%] mx-auto h-fit mt-2 p-1 rounded-lg border">
        <div className=" flex flex-col items-center gap-2">
          <div className="w-24 h-24 rounded-full border object-cover">
            <img src={user?.image} className="w-full rounded-full" alt="" />
          </div>

          <p>{user?.name}</p>
          <p>{user?.username}</p>
          <p>{user?.bio}</p>

          {/* Followers / Following / Posts */}
          <div className="flex w-[100%] justify-around">
            <div className="flex flex-col justify-center items-center">
              <p className="font-bold">{followers}</p>
              <p className="font-light text-[16px]">Followers</p>
            </div>

            <div className="flex flex-col justify-center items-center">
              <p className="font-bold">{user?._count.following}</p>
              <p className="font-light text-[16px]">Following</p>
            </div>

            <div className="flex flex-col justify-center items-center">
              <p className="font-bold">{user?._count.posts}</p>
              <p className="font-light text-[16px]">Posts</p>
            </div>
          </div>

          {/* Follow / Edit Button */}
          {user?.id == userId ? (
            <Dialog>
              <DialogTrigger asChild>
                <Button className="w-[85%]">Edit Profile</Button>
              </DialogTrigger>

              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Edit Profile</DialogTitle>
                </DialogHeader>

                <form
                  className="flex flex-col gap-4"
                  onSubmit={async (e) => {
                    e.preventDefault();

                    const formData = new FormData(e.currentTarget);

                    const name = formData.get("name") as string;
                    const bio = formData.get("bio") as string;
                    const website = formData.get("website") as string;
                    const location = formData.get("location") as string;

                    const res = await updateUserProfile({
                      name,
                      bio,
                      website,
                      location,
                    });

                    if (res.success) {
                      toast.success("Profile Updated");

                      setUser((prev: any) => ({
                        ...prev,
                        name,
                        bio,
                        website,
                        location,
                      }));
                    } else {
                      toast.error("Try again later");
                    }
                  }}
                >
                  <input
                    name="name"
                    defaultValue={user?.name}
                    placeholder="Your name"
                    className="border p-2 rounded w-full"
                  />

                  <textarea
                    name="bio"
                    defaultValue={user?.bio || ""}
                    placeholder="Your bio"
                    className="border p-2 rounded w-full min-h-[80px]"
                  ></textarea>

                  <input
                    name="website"
                    defaultValue={user?.website || ""}
                    placeholder="Website URL"
                    className="border p-2 rounded w-full"
                  />

                  <input
                    name="location"
                    defaultValue={user?.location || ""}
                    placeholder="Location"
                    className="border p-2 rounded w-full"
                  />

                  <Button type="submit" className="w-full">
                    Save Changes
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          ) : (
            <Followuserprofile
              targetid={user?.id}
            
              setFollowers={setFollowers}
            />
          )}

          <div className="w-[85%] mx-auto flex flex-col mt-2 justify-start">
            <p>📍{user?.location || "No location"}</p>
            <p>🔗 {user?.website || "No website"}</p>
            <p>Joined 🤝 {user?.createdAt.toISOString().slice(0, 10)}</p>
          </div>
        </div>
      </div>

      <Separator className="mt-2" />

      {/* Tabs */}
      <div className="flex gap-2 mt-2">
        <Button
          onClick={() => setactive("post")}
          className={active == "post" ? "bg-gray-600 hover:bg-gray-600" : ""}
        >
          Posts
        </Button>

        <Button
          onClick={() => setactive("like")}
          className={active == "like" ? "bg-gray-600 hover:bg-gray-600" : ""}
        >
          Liked Posts
        </Button>
      </div>

      <Separator className="mt-2" />

      {/* Posts */}
      {active === "post" && (
        <div className="md:w-[50%] w-full">
          <div className="w-full mt-5 flex flex-col gap-3 ">
            {user?.posts.map((item: any) => (
              <div
                key={item.id}
                className="w-[98%] mx-auto flex flex-col border gap-1 p-1 rounded-lg"
              >
                <div className="w-full flex justify-between gap-1">
                  <div className="flex md:gap-2 gap-1.5">
                    <div className="w-8 h-8 rounded-full object-cover ">
                      <Link href={`/profile/${item.author.username}`}>
                        <img
                          src={item.author.image || ""}
                          className="rounded-full w-full"
                          alt=""
                        />
                      </Link>
                    </div>

                    <div className="flex md:gap-2 gap-1">
                      <Link href={`/profile/${item.author.username}`}>
                        <p className="font-bold md:text-2xl text-[12px]">
                          {item.author.name}
                        </p>
                      </Link>

                      <p className="md:text-[15px] text-[10px] font-light">
                        @ {item.author.username}
                      </p>

                      <p className="md:text-[15px] text-[10px] font-light">
                        {item.createdAt.toISOString().slice(0, 10)}
                      </p>
                    </div>
                  </div>

                  <Deletepost
                    userid={userId}
                    creatorid={item.author.id}
                    postid={item.id}
                  />
                </div>

                <div className="w-[92%] mx-auto flex flex-col gap-2 ">
                  <p>{item.content}</p>
                  <div className="w-full md:h-[500px] h-[280px] border rounded-lg overflow-hidden">
                  <img
                    src={item.image}
                    className="w-full h-full object-cover rounded-lg"
                    alt=""
                  />
                </div>
                </div>

                <Likepost
                  postId={item.id}
                  ownerid={item.author.id}
                  numberlike={item._count.likes}
                  numbercomment={item._count.comments}
                  userid={userId}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Liked Posts */}
      {active === "like" && (
        <div className="md:w-[50%] w-full">
          <div className="w-full mt-5 flex flex-col gap-3 ">
            {user?.likes.map((item: any) => (
              <div
                key={item.id}
                className="w-[98%] mx-auto flex flex-col border gap-1 p-1 rounded-lg"
              >
                <div className="w-full flex justify-between gap-1">
                  <div className="flex md:gap-2 gap-1.5">
                    <div className="w-8 h-8 rounded-full object-cover ">
                      <Link href={`/profile/${item.post.author.username}`}>
                        <img
                          src={item.post.author.image || ""}
                          className="rounded-full w-full"
                          alt=""
                        />
                      </Link>
                    </div>

                    <div className="flex md:gap-2 gap-1">
                      <Link href={`/profile/${item.post.author.username}`}>
                        <p className="font-bold md:text-2xl text-[12px]">
                          {item.post.author.name}
                        </p>
                      </Link>

                      <p className="md:text-[15px] text-[10px] font-light">
                        @ {item.post.author.username}
                      </p>

                      <p className="md:text-[15px] text-[10px] font-light">
                        {item.post.createdAt.toISOString().slice(0, 10)}
                      </p>
                    </div>
                  </div>

                  <Deletepost
                    userid={userId}
                    creatorid={item.post.author.id}
                    postid={item.post.id}
                  />
                </div>

                <div className="w-[92%] mx-auto flex flex-col gap-2 ">
                  <p>{item.post.content}</p>
                  <div className="w-full md:h-[500px] h-[280px] border rounded-lg overflow-hidden">
                  <img
                    src={item.post.image}
                    className="w-full h-full object-cover rounded-lg"
                    alt=""
                  />
                </div>
                </div>

                <Likepost
                  postId={item.post.id}
                  ownerid={item.post.author.id}
                  numberlike={item.post._count.likes}
                  numbercomment={item.post._count.comments}
                  userid={userId}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
