"use client"
import Image from "next/image";
import Sidebar from './Sidebar'
import MainBody from './MainBody'
import { useState } from "react";

export default function Home() {
  let [isSidebarVisible,setIsSidebarVisible]=useState(false)
  return (
    <div className="h-full w-full text-neutral-100 bg-neutral-850">
         {/* <div className="fixed left-0  top-0 lg:block w-[31%]  h-full">  */}
          <Sidebar isSidebarVisible={isSidebarVisible} setIsSidebarVisible={setIsSidebarVisible}/>
         {/* </div>  */}
          <MainBody setIsSidebarVisible={setIsSidebarVisible}/>
    </div>
  );
}
