"use client";

import React, { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { ImageIcon, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import Createpostindb from "@/action/post.actio";
import toast from "react-hot-toast";
import ImageUpload from "../imageUpload";

function Createpost({ userdata }: any) {
  const [content, setContent] = useState("");
  const [imageurl, setImageUrl] = useState("");
  const [imageupload, setImageUpload] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    try {
      if (!content && !imageurl) {
        toast.error("Write something or upload an image.");
        return;
      }

      setLoading(true);

      // extract uploadthing key
      const imageKey = imageurl ? imageurl.split("/f/")[1] : "";

      const formData = new FormData();
      formData.append("content", content);
      formData.append("imageUrl", imageurl);
      formData.append("imageKey", imageKey);

      const result = await Createpostindb(formData);

      if (result?.success) {
        setContent("");
        setImageUrl("");
        setImageUpload(false);
        toast.success("Post published");
      } else {
        toast.error(result?.message || "Failed to publish post");
      }
    } catch (error) {
      console.log(error);
      toast.error("POST NOT PUBLISHED");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full border rounded-lg">
      {/* TOP ROW */}
      <div className="w-[95%] mx-auto flex p-2">
        <div className="w-8 h-8 rounded-full object-cover border">
          <img
            src={userdata?.image || ""}
            alt=""
            className="w-full h-full object-cover rounded-full"
          />
        </div>

        <Textarea
          placeholder="Enter your caption"
          className="border-none focus-visible:ring-0"
          onChange={(e) => setContent(e.target.value)}
          value={content}
        />
      </div>

      {/* IMAGE UPLOAD AREA */}
      {imageupload && (
        <div className="w-[95%] mx-auto mb-2">
          <ImageUpload
            endpoint="postImage"
            value={imageurl}
            onChange={(url) => setImageUrl(url)}
          />
        </div>
      )}

      <Separator className="mt-6" />

      {/* Bottom buttons */}
      <div className="w-[95%] mx-auto flex justify-between p-2">
        <Button onClick={() => setImageUpload((prev) => !prev)}>
          <ImageIcon className="mr-2" /> Photo
        </Button>

        <Button onClick={handleSubmit} disabled={loading}>
          <Send className="mr-2" />
          {loading ? "Posting..." : "Post"}
        </Button>
      </div>
    </div>
  );
}

export default Createpost;
