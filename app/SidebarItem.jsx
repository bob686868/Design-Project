"use client"
import React, { useRef, useState } from 'react'

const SidebarItem = ({label,Icon}) => {
    const [pos,setPos]=useState({x:0,y:0})
    const [show, setShow] = useState(false);
    const timerRef=useRef(null)
    let extraClasses = show ? "block" : "hidden"

  return (
    <div 
        className='w-full  bg-neutral-900 hover:bg-neutral-700 cursor-pointer rounded-lg flex gap-x-2 p-2 '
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
      <Icon className="size-7 mr-4"></Icon>
      <span>
        {label}   
        </span>

        
        <div className={`${extraClasses} absolute p-1 transition duration-300  z-20 text-xs  bg-neutral-800 border border-neutral-200`}
          style={{left:pos.x+"px", top:pos.y +"px"}}
        >
            {label}
        </div>
    </div>
  )
}

export default SidebarItem
