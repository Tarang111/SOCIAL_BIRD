// "use client";

// import React, { useEffect, useState } from "react";
// import { ModeToggle } from "./modetoggle";
// import Link from "next/link";
// import { Home, User } from "lucide-react";
// import { MenuSlide } from "./sideslider";
// import { SignInButton, UserButton } from "@clerk/nextjs";
// import Notificationslide from "./Notificationslide";
// import { fetch_notification_no } from "@/action/notification.action";

// export default function NavbarClient({ user }: { user: any }) {
//   const [no, setNo] = useState(0);

//   async function getNotificationsNo() {
//     try {
//       const res = await fetch_notification_no();
//       setNo(res);
//     } catch (error) {}
//   }

//   useEffect(() => {
//     getNotificationsNo();
//   }, []);

//   return (
//     <div className="w-full h-[7vh] flex items-center border">
//       <div className="w-[95%] mx-auto flex items-center justify-between">
//         <Link href="/" className="text-primary font-bold text-2xl font-serif">
//           SOCIALBIRD
//         </Link>

//         <div className="hidden gap-16 md:flex items-center">
//           <ModeToggle />
//           <Link href="/" className="flex gap-1 items-center">
//             <Home className="w-4 h-4" /> Home
//           </Link>

//           {user ? (
//             <div className="flex gap-10 items-center">
//               <Notificationslide  />
//               <Link href="/profile" className="flex gap-1 items-center">
//                 <User className="w-4 h-4" /> Profile
//               </Link>
//               <UserButton />
//             </div>
//           ) : (
//             <SignInButton />
//           )}
//         </div>

//         <div className="md:hidden flex items-center gap-4">
//           <ModeToggle />
//           <MenuSlide username={} />
//           {user && <UserButton />}
//         </div>
//       </div>
//     </div>
//   );
// }
