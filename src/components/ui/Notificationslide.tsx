"use client";
import React, { useEffect, useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BellDotIcon } from "lucide-react";
import fetch_notification, {
  fetch_notification_no,
  mark_as_read,
} from "@/action/notification.action";
import { Skeleton } from "./skeleton";

function Notificationslide() {
  type NotificationType = {
    id: string;
    type: "FOLLOW" | "LIKE" | "COMMENT" | "POST";
    read: boolean;
    creator: {
      id: string;
      name: string | null;
      image: string | null;
    };
    post: {
      image: string | null;
      content: string | null;
    } | null;
  };

  const [notifications, setNotifications] = useState<NotificationType[]>([]);
  const [no, setNo] = useState(0);

  async function getNotifications() {
    try {
      const res = await fetch_notification();
      setNotifications(res);
      await mark_as_read();
      setNo(0);
    } catch (error) {}
  }

  async function getNotificationsNo() {
    try {
      const res = await fetch_notification_no();
      setNo(res);
    } catch (error) {}
  }

  useEffect(() => {
    getNotificationsNo();
  }, []);

  // ----------------------------------------------------
  // 🧩 FIXED JSX-SAFE Notification Message Builder
  // ----------------------------------------------------
 function formatMessage(n: NotificationType) {
  switch (n.type) {
    case "FOLLOW":
      return <p>{n.creator?.name} started following you</p>;

    case "LIKE":
      return (
        <div className="flex flex-col gap-1">
          <p>{n.creator?.name} liked your post</p>

          {n.post && (
            <div className="flex items-center gap-2">
              {n.post.content && (
                <span className="text-xs text-muted-foreground">
                  {n.post.content}
                </span>
              )}

              {n.post.image && (
                <img
                  src={n.post.image}
                  className="w-10 h-10 rounded-md object-cover"
                />
              )}
            </div>
          )}
        </div>
      );

    case "COMMENT":
      return (
        <div className="flex flex-col gap-1">
          <p>{n.creator?.name} commented on your post</p>

         

          {/* Post preview */}
          {n.post && (
            <div className="flex items-center gap-2">
              {n.post.content && (
                <span className="text-xs text-muted-foreground">
                  {n.post.content}
                </span>
              )}

              {n.post.image && (
                <img
                  src={n.post.image}
                  className="w-10 h-10 rounded-md object-cover"
                />
              )}
            </div>
          )}
        </div>
      );

    case "POST":
      return <p>{n.creator?.name} created a new post</p>;

    default:
      return <p>You have a new notification</p>;
  }
}


  return (
    <Sheet>
      <SheetTrigger asChild>
        {no > 0 ? (
          <BellDotIcon
            className="w-5 h-5 cursor-pointer fill-red-800 text-yellow-500"
            onClick={getNotifications}
          />
        ) : (
          <BellDotIcon
            className="w-5 h-5 cursor-pointer"
            onClick={getNotifications}
          />
        )}
      </SheetTrigger>

      <SheetContent side="right" className="w-[95%] overflow-y-scroll">
        <SheetHeader>
          <SheetTitle className="flex gap-1">
            New notifications <p>({notifications.length})</p>
          </SheetTitle>
        </SheetHeader>

        {/* Notification List */}
        <div className="mt-4 flex flex-col gap-4">
          {notifications.length === 0 ? (
            <div className="w-full flex flex-col gap-5">
              <Skeleton className="h-12 w-full rounded-lg" />
              <Skeleton className="h-12 w-full rounded-lg" />
              <Skeleton className="h-12 w-full rounded-lg" />
            </div>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                className={`p-3 rounded-lg border flex items-center gap-4 ${
                  !n.read ? "bg-blue-50 dark:bg-blue-900/20" : ""
                }`}
              >
                {/* Creator Image */}
                <img
                  src={n.creator?.image || "/default.png"}
                  className="w-10 h-10 rounded-full object-cover"
                />

                <div className="flex flex-col">
                  {formatMessage(n)}
                </div>

                {/* Post Thumbnail */}
                
              </div>
            ))
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default Notificationslide;
