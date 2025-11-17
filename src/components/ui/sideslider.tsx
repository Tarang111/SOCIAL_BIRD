import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from 'next/link'
import { Menu } from "lucide-react"
import { Bell, Home, User } from 'lucide-react'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { currentUser } from "@clerk/nextjs/server"
import { SignInButton, SignOutButton } from "@clerk/nextjs"
import Notificationslide from "./Notificationslide"

export async function MenuSlide({username}:{username:string}) {
  const user=await currentUser()
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Menu/>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
          
        </SheetHeader>
       <div className=" w-[90%] mx-auto mt-5 mb-5 flex flex-col gap-5">
         <Link href="/" className='flex gap-1 items-center '><Home className='w-4 h-4'/>Home</Link>
                    {user ? <div className="flex flex-col gap-5">
               <p className="flex gap-1 items-center"> <Notificationslide/>(New Notifications)</p>
           <Link href={`/profile/${username}`} className='flex gap-1 items-center '><User className='w-4 h-4'/>Profile</Link>
            <SignOutButton>
              <Button className="w-fit">Logout</Button>
            </SignOutButton>
          </div> 
           : <div className="">
            <SignInButton>
               <Button className="w-fit">Sign in</Button>
            </SignInButton>
           </div>
           }
       </div>

          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
       
      </SheetContent>
    </Sheet>
  )
}
