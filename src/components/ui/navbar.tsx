
import { ModeToggle } from './modetoggle'
import Link from 'next/link'
import { Bell, Home, User } from 'lucide-react'
import { MenuSlide } from './sideslider'
import { currentUser } from '@clerk/nextjs/server'
import { SignInButton, UserButton } from '@clerk/nextjs'
import { Button } from './button'
import syncUser, { getUserById } from '@/action/user.actio'
import Notificationslide from './Notificationslide'
import { fetch_notification_no } from '@/action/notification.action'

 async function Navbar() {
   
    const user=await currentUser()
    if (user) 
          await syncUser()
        const userr=await getUserById(user?.id||"")
      
    
  return (
    <div className='w-full h-[7vh] flex items-center border'>
         <div className="w-[95%] mx-auto flex items-center  justify-between">
             <Link href='/' className='text-primary font-bold text-2xl font-serif'>SOCIALBIRD</Link>
          
          
           <div className="hidden gap-16 md:flex  justify-center items-center">
            <ModeToggle />
           <Link href="/" className='flex gap-1 items-center '><Home className='w-4 h-4'/>Home</Link>
          {user ? <div className="flex gap-10 items-center">
            <Notificationslide />
           <Link href={`/profile/${userr?.username}`} className='flex gap-1 items-center '><User className='w-4 h-4'/>Profile</Link>
           <UserButton/>
          </div> 
           : <div className="">
            <SignInButton/>
           </div>
           }
           </div>
          <div className=" md:hidden flex justify-center items-center gap-4">
            <ModeToggle />
             <MenuSlide username={userr?.username||""} />
             {user?<UserButton/>:
               "" }
          </div>

         </div>


    </div>
  )
}

export default Navbar
