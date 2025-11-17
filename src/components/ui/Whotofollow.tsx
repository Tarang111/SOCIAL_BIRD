
import { getRandomUser } from '@/action/user.actio'
import Image from 'next/image'
import React from 'react'
import { Button } from './button'
import Followuser from './Followuser'
import { Heading1 } from 'lucide-react'

async function Whotofollow() {
    const users=await getRandomUser()
   
  return (
    <div className="">
      <p className='text-2xl font-bold'>Who to follow </p>
      
      {users.length>0?<div className="">
        {users.map((item)=>(
        <div className=" flex justify-between items-center border gap-1 p-1 rounded-lg" key={item.id}>
 <div className=" flex gap-1 items-center">
           <div className="w-10 h-10 object-cover rounded-full  ">
            <img src={item.image||""} className='w-full rounded-full' alt=""  />
          </div>
         <div className=" flex gap-0 flex-col">
              <p>{item.name||"name not found!!"}</p>
              <p className='font-light text-[12px]'>{item._count.followers} Followers</p>
         </div>
 </div>
<Followuser targetid={item.id} />
        </div>
       ))}
       </div>:"No user found"}
    </div>
  )
}

export default Whotofollow