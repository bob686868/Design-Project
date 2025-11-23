export default function SkeletonVideoCard() {
  return (
    <div className="w-full max-w-[360px]">
      {/* Thumbnail */}
      <div className="h-48 w-full rounded-xl skeleton"></div>

      <div className="flex gap-3 mt-3">
        {/* Channel Image */}
        <div className="h-10 w-10 rounded-full skeleton"></div>

        {/* Text Blocks */}
        <div className="flex flex-col gap-2 w-full">
          <div className="h-4 rounded-md w-3/4 skeleton"></div>
          <div className="h-4 rounded-md w-1/2 skeleton"></div>
          <div className="h-4 rounded-md w-1/3 skeleton"></div>
        </div>
      </div>
    </div>
  );
}
