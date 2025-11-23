"use client"
import SidebarItem from "./SidebarItem";
import {
  MdHome,
  MdSmartDisplay,
  MdSubscriptions,
  MdVideoLibrary,
  MdHistory,
  MdWatchLater,
  MdThumbUp,
  MdLibraryMusic,
  MdSportsEsports,
  MdTrendingUp,
  MdMusicNote,
  MdSportsSoccer,
  MdArticle,
  MdOutlineDownload,
  MdOutlinePlaylistPlay,
  MdOutlineVideoLibrary,
  MdPerson,
} from "react-icons/md";

import SmallSidebar from './SmallSidebar'

import { GiHamburgerMenu } from "react-icons/gi";
import { FaYoutube } from "react-icons/fa";
const sidebarItems1 = [
  // Main
  { label: "Home", icon: MdHome },
  { label: "Shorts", icon: MdSmartDisplay },
  { label: "Subscriptions", icon: MdSubscriptions },
  { label: "You", icon: MdPerson },
];
const sidebarItems2 = [
  // Library
  { label: "History", icon: MdHistory },
  { label: "Watch Later", icon: MdWatchLater },
  { label: "Playlists", icon: MdOutlinePlaylistPlay },
  { label: "Your Videos", icon: MdOutlineVideoLibrary },
  { label: "Downloads", icon: MdOutlineDownload },
];
const sidebarItems3 = [
  // Explore
  { label: "Trending", icon: MdTrendingUp },
  { label: "Music", icon: MdLibraryMusic },
  { label: "Gaming", icon: MdSportsEsports },
  { label: "Sports", icon: MdSportsSoccer },
  { label: "News", icon: MdArticle },
];

const Sidebar = ({isSidebarVisible,setIsSidebarVisible}) => {
  let extraClasses=isSidebarVisible ? "-translate-x-0" : "-translate-x-[100%]"
  // let extraClasses=""
  let extraClasses2=!isSidebarVisible ? "md:block" : ""
  return (
      <div>
      {/* <div className={`${extraClasses} fixed top-0 left-0 w-64 transition z-[200] bg-neutral-950  duration-300 lg:transition-none`}> */}
        <div
  className={`fixed top-0 left-0 h-full w-64 pt-2  bg-neutral-900  overflow-scroll z-[9999]  transition-transform lg:transition-none duration-300
    ${isSidebarVisible ? "translate-x-0" : "-translate-x-full"}
  `}
>     <div className="flex  items-center px-5" >

          <div className=" p-2 rounded-full w-fit  hover:bg-neutral-700 cursor-pointer" onClick={()=>setIsSidebarVisible(false)}>
            <GiHamburgerMenu className="size-6  block rounded-full " ></GiHamburgerMenu>
          </div>
          <div className="flex p-2 items-center">
            <FaYoutube className="text-red-400 size-8  "></FaYoutube>
            <span className="font-bold text-xl tracking-tighter">Youtube</span>
          </div>
              </div>
        <div className="p-4 border-b border-neutral-400">
          {sidebarItems1.map((s) => (
            <SidebarItem label={s.label} Icon={s.icon}></SidebarItem>
          ))}
        </div>
        <div className="p-4 border-b border-neutral-400">
          {sidebarItems2.map((s) => (
            <SidebarItem label={s.label} Icon={s.icon}></SidebarItem>
          ))}
        </div>
        <div className="p-4 border-b border-neutral-400">
          {sidebarItems3.map((s) => (
            <SidebarItem label={s.label} Icon={s.icon}></SidebarItem>
          ))}
        </div>
      </div>


      <div className={`hidden ${extraClasses2}`}>
        <SmallSidebar setIsSidebarVisible={setIsSidebarVisible}></SmallSidebar>
      </div> 

    </div>
  )
};

export default Sidebar;
