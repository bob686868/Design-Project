import React from 'react'
import Navbar from './Navbar'
import { Suspense } from "react";
import HomeSkeletonGrid from "./HomeSkeletonGrid";
import VideoList from "./VideoList";
import Carousel from './Carousel'





const MainBody = ({setIsSidebarVisible}) => {
  return (
    <div>
      <Navbar setIsSidebarVisible={setIsSidebarVisible}></Navbar>
      <div className="mt-15">

          <Suspense fallback={<HomeSkeletonGrid />}>
      <VideoList />
    </Suspense>
      </div>

    </div>
  )
}

export default MainBody
