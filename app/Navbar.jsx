import React from "react";
import Carousel from "./Carousel";
import { MdMenu, MdSearch, MdMic, MdNotifications } from "react-icons/md";

import { FaPlus, FaRegBell } from "react-icons/fa";

import { AiOutlineUser } from "react-icons/ai";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaYoutube } from "react-icons/fa";

const Navbar = ({ setIsSidebarVisible }) => {
  return (
    <div>

    <div className="fixed top-0 left-0 w-full p-2 flex items-center justify-between">
      <div className="flex gap-2 items-center">
        <div
          className="hover:bg-neutral-700 md:invisible cursor-pointer p-2 rounded-full"
          onClick={() => setIsSidebarVisible(true)}
          >
          <GiHamburgerMenu className="size-6 "></GiHamburgerMenu>
        </div>
        <div className="flex p-2 items-center ml-2">
          <FaYoutube className="text-red-400 size-8 "></FaYoutube>
          <span className="font-bold text-xl tracking-tighter">Youtube</span>
        </div>
      </div>

      <div className="flex flex-1 max-w-[600px]">
        <div className="flex flex-1 flex-row-reverse relative">
          <input
            type="text"
            placeholder="Search"
            className="p-2 pl-3 flex peer flex-1 border focus:pl-10 border-neutral-500 rounded-l-full  outline-none   focus:border-blue-500"
            />
          <MdSearch className="hidden  peer-focus:block absolute size-7 left-3 top-2 pr-1 " />
        </div>
        <button className=" cursor-pointer p-2 w-15 rounded-r-full border border-neutral-500 border-l-0 bg-neutral-800">
          <MdSearch className="mx-auto size-6 "></MdSearch>
        </button>
        <div className="p-2 rounded-full button ml-2">
          <MdMic className="size-7 "></MdMic>
        </div>
      </div>

      <div className="flex gap-x-3 items-center">
        <div className="rounded-full button py-2 px-4 flex items-center ">
          <FaPlus></FaPlus>
          <span className="ml-1">Create</span>
        </div>
        <div className="relative group cursor-pointer">
          <span className="absolute left-5 group bg-red-500 rounded-full text-sm py-[1px] px-[2px] pointer-events-none">
            9+
          </span>
          <div className="button p-2 rounded-full group-hover:bg-neutral-700">
            <FaRegBell className="size-5"></FaRegBell>
          </div>
        </div>
        <div className="rounded-full p-2 w-10 flex items-center justify-center h-10 cursor-pointer bg-cyan-500">
          <span className="text-xl">I</span>
        </div>
      </div>
    </div>
    <Carousel></Carousel>
    </div>
  );
};

export default Navbar;
