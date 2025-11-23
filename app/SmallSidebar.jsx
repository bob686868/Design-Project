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

import { GiHamburgerMenu } from "react-icons/gi";
import { FaYoutube } from "react-icons/fa";

import SmallSidebarItem from './SmallSidebarItem'


import React from "react";

const sidebarItems1 = [
  // Main
  { label: "Home", icon: MdHome },
  { label: "Shorts", icon: MdSmartDisplay },
  { label: "Subscriptions", icon: MdSubscriptions },
  { label: "You", icon: MdPerson },
];


const SmallSidebar = ({setIsSidebarVisible}) => {
  return (
      <div
  className={`fixed -mt-1 top-0 -1 ml-2 left-0 h-full w-16 z-[9999] text-sm bg-neutral-950  transition-transform lg:transition-none duration-300
   
  `}
>     
<div className="flex   items-center px-5" >

              </div>
        <div className="p-4 flex flex-col items-center">
          <div className="hover:bg-neutral-700 mb-5 cursor-pointer -ml-2 p-2 rounded-full" onClick={()=>setIsSidebarVisible(true)}>
            <GiHamburgerMenu className="size-6 "></GiHamburgerMenu>
          </div>
          {sidebarItems1.map((s) => (
            <SmallSidebarItem label={s.label} Icon={s.icon}></SmallSidebarItem>
          ))}
        </div>

      </div>
  );
};

export default SmallSidebar;
