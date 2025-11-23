"use client";
import Video from "./Video";
import React from 'react'
export const mockVideos = [
  {
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    title: "10 JavaScript Tricks Every Developer Should Know",
    channelName: "CodeMaster",
    views: "1.2M views",
    timeAgo: "2 weeks ago",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1593642634367-d91a135587b5?auto=format&fit=crop&w=800&q=80",
    avatar: "https://randomuser.me/api/portraits/women/45.jpg",
    title: "Learn React in 30 Minutes",
    channelName: "ReactPro",
    views: "850K views",
    timeAgo: "1 month ago",
  },
  {
    thumbnail: "https://picsum.photos/800/450?random=3",
    avatar: "https://randomuser.me/api/portraits/men/56.jpg",
    title: "Next.js App Router Full Tutorial",
    channelName: "DevAcademy",
    views: "620K views ",
    timeAgo: "3 days ago",
  },
  {
    thumbnail: "https://picsum.photos/800/450?random=4",
    avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    title: "I Tried Creating a YouTube Clone",
    channelName: "BuildWithMe",
    views: "430K views ",
    timeAgo: "5 days ago",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=800&q=80",
    avatar: "https://randomuser.me/api/portraits/men/88.jpg",
    title: "The BEST Tailwind Tips Nobody Told You",
    channelName: "TailwindHub",
    views: "390K views ",
    timeAgo: "1 week ago",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=800&q=80",
    avatar: "https://randomuser.me/api/portraits/women/23.jpg",
    title: "Why Next.js Changed Everything",
    channelName: "TechTalks",
    views: "2.1M views ",
    timeAgo: "4 months ago",
  },
];





export default function VideoList() {
  return (
    <div className="
    mt-28
      grid 
      grid-cols-1 
      md:grid-cols-2 
      xl:grid-cols-3 
      gap-6 
      px-6 
      py-6
      md:ml-20
    "
    >
      {mockVideos.map((v, i) => (
        <Video key={i} {...v} />
      ))}
    </div>
  );
}
