

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { auth, currentUser } from '@clerk/nextjs/server';
import Image from 'next/image';
import { getUserById } from '@/action/user.actio';
import  {Separator}  from '@/components/ui/separator';

import Link from "next/link";
import { Link2 } from 'lucide-react';

 async function Sidebarr() {
    const user=await currentUser()
    
    if(!user) return( <UnAuthenticatedSidebar/>)
         
         
        const userdata= await getUserById(user.id)
          if(!userdata) return null
        
      
  return (
    
      
       <div className="w-[90%] border flex flex-col justify-center items-center rounded-lg p-2 mx-auto">
              {/* about user */}
              <div className="flex flex-col justify-center items-center p-2">
                <div className=" w-14 h-14 rounded-full object-cover border">
               <Link href={`/profile/${userdata.username}`}><img src={userdata.image||""} alt="" className='w-full h-full object-cover  rounded-full' /></Link>
              </div>
             <Link href={`/profile/${userdata.username}`}> <p className='font-bold '>{userdata.name}</p></Link>
              <p className='font-light text-[12px] '>{userdata.username?userdata.username:userdata.email.split("@")[0]}</p>
              <p className='font-light'>{userdata.bio||"no bio"}</p>
              </div>
              <Separator className='my-3'/>
              {/* {followers and following} */}
              <div className="flex justify-between w-full p-2">
                <div className="flex flex-col justify-center items-center">
                  <p className='text-xl '>{userdata._count.followers}</p>
                  <p className='font-light'>Followers</p>
                </div>
                 <div className="flex flex-col justify-center items-center">
                  <p className='text-xl'>{userdata._count.following}</p>
                  <p className='font-light'>Following</p>
                </div>
              </div>
              <Separator className='my-3'/>
              {/* location and website */}
              <div className=" w-full justify-start flex flex-col">
                <div className=" flex gap-1 justify-start items-center w-full">
                  {/* <MapIcon className='w-4 h-4'/> */}
                  
                  <p>📍{userdata.location||"no location "}</p>
                </div>

                <div className="flex gap-1 justify-start items-center w-full">
                  <Link2 className='w-4 h-4'/>
                   <p>{userdata.website||"no website..."}</p>
                </div>
              </div>
       </div>


     
       

    
  )
}
 

export default Sidebarr

 function UnAuthenticatedSidebar() {
  return (
    <div className="sticky top-20">
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-xl font-semibold">
            Welcome Back!
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground mb-4">
            Login to access your profile and connect with others.
          </p>

          <SignInButton mode="modal">
            <Button className="w-full" variant="outline">
              Login
            </Button>
          </SignInButton>

          <SignUpButton mode="modal">
            <Button className="w-full mt-2" variant="default">
              Sign Up
            </Button>
          </SignUpButton>
        </CardContent>
      </Card>
    </div>
  );
}
