import type { Metadata } from "next";

import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "@/components/themeprovider";
import Navbar from "@/components/ui/navbar";
import { Sidebar } from "lucide-react";
import Sidebarr from "@/components/ui/Sidebar";
import {Toaster} from 'react-hot-toast'
import Whotofollow from "@/components/ui/Whotofollow";



export const metadata: Metadata = {
  title: "Social Bird",
  description: "You can connect and post",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ClerkProvider>
        <body >
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <div className="min-h-screen">
              <Navbar/>
             <main className="py-8">
                <div className="md:w-[90%] w-[100%]  flex md:flex-row flex-col gap-4 mx-auto">
                     <div className="md:w-[20%] w:[100%] "><Sidebarr/></div>
                    <div className=" md:w-[95%] w-[100%]  flex md:flex-row flex-col gap-5">
                      <div className=" w-[100%] ">
                        {children}
                      </div>
                     
                    </div>
                </div>
             </main>
            </div>
            <Toaster/>
          </ThemeProvider>
        </body>
      </ClerkProvider>
    </html>
  );
}
