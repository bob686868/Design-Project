"use client";
import React, { useState,useRef } from "react";

const SidebarItem = ({ label, Icon }) => {
     const [pos,setPos]=useState({x:0,y:0})
      const [show, setShow] = useState(false);
      const timerRef=useRef(null)
    let extraClasses = show ? "block" : "hidden"

  return (
    <div
      className="w-17 flex  -ml-2 flex-col justify-center  hover:bg-neutral-700 cursor-pointer rounded-lg  gap-x-2 py-3 px-2 items-center"
           onMouseMove={(e)=>{

            setPos({x:e.clientX+8,y:e.clientY+14})
            clearTimeout(timerRef.current)
    setShow(false);
        timerRef.current = setTimeout(() => {
      setShow(true);
    }, 800);
  }}
  onMouseLeave={()=>clearTimeout(timerRef.current)}
    >
      <Icon className="size-6  translate"></Icon>
      <span className="text-xs">{label}</span>

        <div className={`${extraClasses} absolute p-1 transition duration-300  z-20 text-xs  bg-neutral-800 border border-neutral-200`}
          style={{left:pos.x+"px", top:pos.y +"px"}}
        >
            {label}
        </div>
    </div>
  );
};

export default SidebarItem;
