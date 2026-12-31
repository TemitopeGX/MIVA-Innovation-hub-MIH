"use client";

import { useEffect, useState } from "react";
import { images } from "@/lib/images";

const SECONDS = 30;

const slides = [
  { src: images.pair(2200), alt: "Two students looking at a laptop together", position: "object-[25%_75%] sm:object-[center_75%]" },
  { src: images.builder(2200), alt: "A student working on a laptop at a tech event", position: "object-[center_30%]" },
  { src: images.group(2200), alt: "Students sitting together with laptops", position: "object-center" },
  { src: images.classroom(2200), alt: "A student with a laptop in a lecture room", position: "object-[center_35%]" },
];

// Where each slide sits, by how many steps ahead of the current one it is.
const places = ["left-0", "left-[calc(88%+12px)]", "left-[calc(176%+24px)] opacity-0", "left-[calc(-88%-12px)]"];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [index, paused]);

  const control = "grid size-12 place-items-center rounded-full bg-white text-navy shadow-lg hover:bg-mist";

  return (
    <div aria-roledescription="carousel" className="relative h-[62svh] max-h-[860px] min-h-[380px] overflow-hidden md:h-[82svh] md:min-h-[520px]">
      {slides.map((slide, i) => {
        const step = (i - index + slides.length) % slides.length;
        return (
          <div
            key={slide.src}
            aria-hidden={step !== 0}
            onClick={step === 1 ? next : undefined}
            className={`absolute inset-y-0 w-[88%] overflow-hidden rounded-3xl bg-navy ${places[step]} ${step === 1 ? "cursor-pointer" : ""} ${step === 2 ? "" : "transition-[left] duration-1000 ease-in-out motion-reduce:transition-none"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.src} alt={slide.alt} className={`size-full object-cover ${slide.position}`} />
          </div>
        );
      })}

      <div className="absolute right-[calc(12%+16px)] bottom-4 flex gap-2 md:bottom-6">
        <button type="button" className={control} onClick={() => setPaused(!paused)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>{paused ? "▶" : "❚❚"}</button>
        <button type="button" className={control} onClick={next} aria-label="Next image">→</button>
      </div>
    </div>
  );
}
