"use client";

import { useEffect, useState } from "react";
import { home } from "@/lib/data";

const SECONDS = 30;

// Where each slide sits, by how many steps ahead of the current one it is.
const places = ["left-0", "left-[calc(88%+12px)]", "left-[calc(176%+24px)] opacity-0", "left-[calc(-88%-12px)]"];

export default function HeroCarousel() {
  const { slides } = home;
  const count = slides.length || 1;
  const [at, setIndex] = useState(0);
  const index = at % count;
  const [paused, setPaused] = useState(false);
  const next = () => setIndex((i) => (i + 1) % count);

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [index, paused, count]);

  const control = "grid size-12 place-items-center rounded-full bg-white text-navy shadow-lg hover:bg-mist";

  return (
    <div aria-roledescription="carousel" className="relative h-[62svh] max-h-[860px] min-h-[380px] overflow-hidden md:h-[82svh] md:min-h-[520px]">
      {slides.map((slide, i) => {
        const step = (i - index + count) % count;
        return (
          <div
            key={i}
            aria-hidden={step !== 0}
            onClick={step === 1 ? next : undefined}
            className={`absolute inset-y-0 w-[88%] overflow-hidden rounded-3xl bg-navy ${places[step < 2 ? step : step === count - 1 ? 3 : 2]} ${step === 1 ? "cursor-pointer" : ""} ${step > 1 && step < count - 1 ? "" : "transition-[left] duration-1000 ease-in-out motion-reduce:transition-none"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.image} alt={slide.alt} className={`size-full object-cover ${slide.position || "object-center"}`} />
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
