import React from 'react'
import Image from 'next/image'
import Menu from './Menu'

const Video = ({thumbnail,avatar,title,channelName,views,timeAgo}) => {
  
  return (
    <div className='flex flex-col rounded-sm hover:bg-neutral-700 p-2 transition duration-300 hover:outline hover:outline-neutral-200 cursor-pointer'>
       <Image
       src={thumbnail}
       width={400}
       height={400}
       className='rounded-md w-full h-80 md:h-45'
        />
      <div className="flex gap-x-1 mt-2 w-full">
        <Image
        src={avatar}
        width={150}
        height={150}
        className='rounded-full  mr-2 w-10 h-10'
        />

          <div className='flex flex-col flex-1'>
            <div className="font-bold text-md">
              {title}
            </div>
            <div className='text-neutral-400'>
              {channelName}
            </div>
            <div className='flex text-neutral-400'>
              <span>{views}</span>
              <span className='px-1.5'>•</span>
              <span>{timeAgo}</span>
            </div>
          </div>

            <Menu/>

        </div>
    </div>
  )
}

export default Video
