"use client"
import SkeletonVideoCard from "./SkeletonVideoCard";

export default function HomeSkeletonGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-8 py-6">
      {Array.from({ length: 12 }).map((_, i) => (
        <SkeletonVideoCard key={i} />
      ))}
    </div>
  );
}
