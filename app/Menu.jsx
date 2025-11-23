"use client";
import React, { useEffect, useRef, useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import {
  MdQueue,
  MdWatchLater,
  MdPlaylistAdd,
  MdDownload,
  MdShare,
  MdOutlineDoNotDisturbAlt,
  MdOutlineThumbDownOffAlt,
  MdFlag,
} from "react-icons/md";

export const videoMenuItems = [
  { id: 1, label: "Add to queue", icon: MdQueue },
  { id: 2, label: "Save to Watch later", icon: MdWatchLater },
  { id: 3, label: "Save to playlist", icon: MdPlaylistAdd },
  { id: 4, label: "Download", icon: MdDownload },
  { id: 5, label: "Share", icon: MdShare },
  { id: 6, label: "Not interested", icon: MdOutlineDoNotDisturbAlt },
  { id: 7, label: "Don’t recommend channel", icon: MdOutlineThumbDownOffAlt },
  { id: 8, label: "Report", icon: MdFlag },
];

const Menu = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });

  const menuRef = useRef(null);

  const toggleMenu = (e) => {
    e.stopPropagation();

    const rect = e.currentTarget.getBoundingClientRect();

    const top = rect.top < window.innerHeight / 2 ? rect.height + 8 : -250;
    const left = rect.right < window.innerWidth / 2 ? 0 : -240;

    setCoords({ top, left });
    setIsVisible(!isVisible);
  };

  useEffect(() => {
    const handleOutside = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target)
      ) {
        setIsVisible(false);
      }
    };

    document.addEventListener("click", handleOutside);

    return () => document.removeEventListener("click", handleOutside);
  }, []);

  return (
    <div className="relative">
      {/* Button */}
      <div
      ref={menuRef}
        onClick={toggleMenu}
        className="p-2 rounded-full hover:bg-neutral-600 cursor-pointer"
      >
        <BsThreeDotsVertical className="size-5" />
      </div>

      {/* Menu */}
      {isVisible && (
        <div
          className="absolute bg-neutral-800 z-20 w-60 rounded-lg p-2 shadow-xl"
          style={{
            top: coords.top,
            left: coords.left,
          }}
        >
          {videoMenuItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className="w-full flex items-center gap-4 p-2 hover:bg-neutral-700 rounded-lg"
            >
              <Icon size={22} />
              <span className="text-sm">{label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Menu;
