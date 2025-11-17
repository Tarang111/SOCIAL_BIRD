"use client";
import { fetchlikeresult, likepost } from '@/action/post.actio';
import { log } from 'console';
import { Heart, MessageCircleHeart, ThumbsUp } from 'lucide-react'
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { CommentOnPost } from './Comment';


function Likepost({ postId,ownerid,numberlike,numbercomment,userid }: { postId: string,ownerid:string ,numberlike:number,numbercomment:number ,userid:string}) {
  
   const [nolike,setnolike]=useState(numberlike)
   async function handlelike()
     {
         const res=await likepost(postId,ownerid)
         
         setlike(res.isliked||false)
         
         
     }  
     async function fetchlike()
     {
         const res=await fetchlikeresult(postId)
         setlike(res.isliked||false)
     }  
     
     useEffect(()=>{
            fetchlike()
     },[])
    const [like,setlike]=useState(false)
  return (
    <div className="w-[92%] mx-auto flex gap-5">
              <div className="flex gap-1 items-center">
                {/* {like?<ThumbsUp className='w-6 h-6 fill-blue-800 cursor-pointer' onClick={()=>{handlelike()}} />:<ThumbsUp className='w-6 h-6 cursor-pointer' onClick={()=>{handlelike()}}/>} */}
                {like?<Heart className='w-6 h-6 fill-red-600 cursor-pointer' onClick={()=>{handlelike(), setnolike((prev)=>prev-1),setlike(prev=>!prev)}} />:<Heart className='w-6 h-6 cursor-pointer' onClick={()=>{handlelike(),setnolike((prev)=>prev+1),setlike(prev=>!prev)}}/>}
              <p className='font-bold text-[18px]'>{nolike}</p>
              </div>
              
              <div className="flex gap-1 items-center">
              <CommentOnPost  userId={userid} postid={postId} ownerid={ownerid} />
                <p className='font-bold text-[18px]'>{numbercomment}</p>
              </div>
             </div>
  )
}

export default Likepost