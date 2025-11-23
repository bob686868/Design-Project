"use client";
import React, { useRef, useState, useEffect } from "react";
import Category from "./Category";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";

const topics = [
  "All",
  "Programming",
  "Music",
  "Gaming",
  "Mixes",
  "Podcasts",
  "Live",
  "AI",
  "Physics",
  "News",
  "Recently uploaded",
  "Watched",
];

const Carousel = () => {
  let [active, setActive] = useState("All");
  let [offset, setOffset] = useState(-10);
  const [width, setWidth] = useState(0);

  let carouselRef = useRef();
  const [totalWidth, setTotalWidth] = useState(0);

  // Measure widths after first render
  useEffect(() => {
    setWidth(window.innerWidth);

    const measure = () => {
      if (carouselRef.current) {
        setTotalWidth(carouselRef.current.scrollWidth);
      }
    };

    measure();
    window.addEventListener("resize", () => {
      setWidth(window.innerWidth);
      measure();
    });

    return () => window.removeEventListener("resize", measure);
  }, []);

  const maxOffset = Math.max(0, totalWidth - width);

  function moveRight() {
    setOffset((prev) => Math.min(prev + 100, maxOffset + 20));
  }

  function moveLeft() {
    setOffset((prev) => Math.max(prev - 100, -10));
  }

  return (
    <div className="relative w-full">
      {/* LEFT BUTTON */}
      {offset > 10 && (
        <MdKeyboardArrowLeft
          className="absolute left-2 -top-9 w-10 h-10 z-50 bg-neutral-900 rounded-full cursor-pointer"
          onClick={moveLeft}
        />
      )}

      {/* CAROUSEL */}
      <div
        className="flex gap-x-3 whitespace-nowrap transition duration-200 fixed top-20 left-0"
        ref={carouselRef}
        style={{ transform: `translateX(${-offset}px)` }}
      >
        {topics.map((t) => (
          <Category key={t} text={t} active={active} setActive={setActive} />
        ))}
      </div>

      {/* RIGHT BUTTON */}
      {offset < maxOffset && (
        <MdKeyboardArrowRight
          className="absolute right-2 -top-9 w-10 h-10 z-50 bg-neutral-900 rounded-full cursor-pointer"
          onClick={moveRight}
        />
      )}
    </div>
  );
};

export default Carousel;
