"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  images: string[];
  alt: string;
  imgClassName?: string;
  intervalMs?: number; // auto-advance; 0 turns it off
};

// Small dependency-free carousel. Clicks on its controls don't reach the
// parent card, so arrows/dots don't open the project modal.
const ImageCarousel = ({ images, alt, imgClassName = "", intervalMs = 3500 }: Props) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = images.length;

  useEffect(() => {
    if (!intervalMs || paused || count < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), intervalMs);
    return () => clearInterval(t);
  }, [intervalMs, paused, count]);

  const go = (e: React.MouseEvent, next: number) => {
    e.stopPropagation();
    setIndex((next + count) % count);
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
        <>
          <button
            type="button"
            aria-label="Previous screenshot"
            onClick={(e) => go(e, index - 1)}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm">
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Next screenshot"
            onClick={(e) => go(e, index + 1)}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm">
            <ChevronRight size={18} />
          </button>
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Show screenshot ${i + 1}`}
                onClick={(e) => go(e, i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-5 bg-white" : "w-1.5 bg-white/60 hover:bg-white/90"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ImageCarousel;
