"use client";
import { deletePost } from '@/action/post.actio';
import { Trash2 } from 'lucide-react';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from './button';
import { PopoverClose } from '@radix-ui/react-popover';
import { useRouter } from 'next/navigation';


function Deletepost({userid,creatorid,postid}:{userid:string,creatorid:string,postid:string}) {
  const [loading,setloading]=useState(false)

  async function handledelete() {
    try {
      setloading(true)
      const res= await deletePost(postid)
      
      if(res.success){ 
        toast.success(res.message)
        window.location.reload();
      }
    } catch (error) {
      toast.error("Some Error occured try again later")
    } finally {
      setloading(false)
    }
  }

  return (
    <div className="">
      <Popover>
        {(userid===creatorid) && (
          <PopoverTrigger asChild>
            <Trash2 className='md:w-6 md:h-6 w-4 h-4 cursor-pointer hover:text-red-600' />
          </PopoverTrigger>
        )}

        <PopoverContent className='absolute right-[50%] top-0'>
          <p>Are you sure you want to delete?</p>
          <div className="flex gap-2 mt-2">
            <Button onClick={handledelete}>
              {loading ? "Deleting..." : "Yes"}
            </Button>

            {/* FIX: avoid nested buttons */}
            <PopoverClose asChild>
              <Button variant="secondary">No</Button>
            </PopoverClose>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

export default Deletepost
