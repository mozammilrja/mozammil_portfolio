"use client";

import { useEffect, useState } from "react";

type Props = {
  images: string[];
  alt: string;
  imgClassName?: string;
  intervalMs?: number; // average time per slide; 0 turns auto-advance off
};

// Traffic-light colours, repeated for as many screenshots as there are.
const DOT_COLORS = ["bg-green-400", "bg-yellow-400", "bg-red-400"];

// Small dependency-free carousel. Each instance waits a random delay before
// its first slide and then advances at a slightly random pace, so cards on the
// same page never slide in step. Clicks on the dots don't reach the parent
// card, so they don't open the project modal.
const ImageCarousel = ({ images, alt, imgClassName = "", intervalMs = 4000 }: Props) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = images.length;

  useEffect(() => {
    if (!intervalMs || paused || count < 2) return;
    let timer: ReturnType<typeof setTimeout>;
    // Random pace: between 75% and 150% of the average interval, per slide.
    const nextDelay = () => intervalMs * (0.75 + Math.random() * 0.75);
    const tick = () => {
      setIndex((i) => (i + 1) % count);
      timer = setTimeout(tick, nextDelay());
    };
    // Random start, so cards that mount together begin at different times.
    timer = setTimeout(tick, Math.random() * intervalMs * 1.5 + 800);
    return () => clearTimeout(timer);
  }, [intervalMs, paused, count]);

  const go = (e: React.MouseEvent, next: number) => {
    e.stopPropagation();
    setIndex(next);
  };

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}>
      <div
        className="flex h-full transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}>
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${alt} — screenshot ${i + 1} of ${count}`}
            loading={i === 0 ? "eager" : "lazy"}
            className={`w-full h-full shrink-0 ${imgClassName}`}
          />
        ))}
      </div>

      {count > 1 && (
        <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Show screenshot ${i + 1}`}
              aria-current={i === index}
              onClick={(e) => go(e, i)}
              className={`h-3 rounded-full shadow transition-all duration-300 ${
                DOT_COLORS[i % DOT_COLORS.length]
              } ${i === index ? "w-6 opacity-100" : "w-3 opacity-50 hover:opacity-90"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageCarousel;
