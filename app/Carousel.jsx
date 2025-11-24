"use client";
import React, { useRef, useState, useEffect } from "react";
import Category from "./Category";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";

const topics = [
  "All","Programming","Music","Gaming","Mixes","Podcasts","Live","AI","Physics",
  "News","Recently uploaded","Watched","Movies","Sports","Technology",
  "Education","Comedy","Travel","Fashion","Health & Fitness","Cooking","DIY"
];

const Carousel = () => {
  const [active, setActive] = useState("All");
  const [offset, setOffset] = useState(0);
  const [maxOffset, setMaxOffset] = useState(0);
  const carouselRef = useRef();

  // Measure width on mount + resize
  useEffect(() => {
    const measure = () => {
      if (!carouselRef.current) return;

      const totalWidth = carouselRef.current.scrollWidth;
      const viewportWidth = window.innerWidth;

      setMaxOffset(Math.max(0, totalWidth - viewportWidth));
    };

    measure();
    window.addEventListener("resize", measure);

    return () => window.removeEventListener("resize", measure);
  }, []);

  const moveRight = () => {
    setOffset((prev) => Math.min(prev + 120, maxOffset));
  };

  const moveLeft = () => {
    setOffset((prev) => Math.max(prev - 120, 0));
  };

  return (
    <div className="relative mt-6 ">

      {/* LEFT ARROW */}
      {offset > 0 && (
        <MdKeyboardArrowLeft
          className="absolute left-2 md:left-17 -top-1 w-10 h-10 z-5000 bg-neutral-900 rounded-full cursor-pointer"
          onClick={moveLeft}
        />
      )}

      {/* CAROUSEL */}
      <div
        ref={carouselRef}
        className="
          flex gap-x-3 whitespace-nowrap transition-transform duration-200 
          
          ml-[10px] md:ml-[100px]
        "
        style={{ transform: `translateX(-${offset}px)` }}
      >
        {topics.map((t) => (
          <Category key={t} text={t} active={active} setActive={setActive} />
        ))}
      </div>

      {/* RIGHT ARROW */}
      {offset < maxOffset && (
        <MdKeyboardArrowRight
          className="absolute right-2  -top-1  w-10 h-10 z-50 bg-neutral-900 rounded-full cursor-pointer"
          onClick={moveRight}
        />
      )}
    </div>
  );
};

export default Carousel;
