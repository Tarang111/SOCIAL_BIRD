"use client";

import React, { useEffect, useState } from "react";
import { Button } from "./button";
import { checkfollow, followuser } from "@/action/user.actio";
import toast from "react-hot-toast";

export default function Followuserprofile({
  targetid,
  
  setFollowers,     // 🔥 added
}: {
  targetid: string;

  setFollowers: (fn: (prev: number) => number) => void;
}) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleFollow() {
    try {
      setLoading(true);

      const result = await followuser(targetid);

      if (result?.success) {
        toast.success(result.message);
        setIsFollowing(result.followed || false);

        if (result.followed) {
          setFollowers((prev) => prev + 1); // 🔥 update parent state
        } else {
          setFollowers((prev) => prev - 1); // 🔥 update parent state
        }
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Follow error:", error);
    } finally {
      setLoading(false);
    }
  }

  async function iffollow() {
    try {
      const res = await checkfollow(targetid);
      setIsFollowing(res?.isfollowed || false);
    } catch (error) {}
  }

  useEffect(() => {
    iffollow();
  }, []);

  return (
    <Button onClick={handleFollow} disabled={loading} >
      {loading ? "..." : isFollowing ? "Unfollow" : "Follow"}
    </Button>
  );
}
