"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type SlideshowProps = {
  label?: string;
  sourcePrefix?: string;
  slideCount?: number;
};

export default function HomebuyerSlideshow({
  label = "Ardent first-time homebuyer carousel",
  sourcePrefix = "/homebuyer-slide-",
  slideCount = 8,
}: SlideshowProps) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timeout = window.setTimeout(() => moveTo((current + 1) % slideCount), 4000);
    return () => window.clearTimeout(timeout);
  }, [current, playing, visible, slideCount]);

  function moveTo(index: number) {
    const element = track.current;
    if (!element) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({ left: index * element.clientWidth, behavior: reducedMotion || Math.abs(index - Math.round(element.scrollLeft / element.clientWidth)) > 1 ? "instant" : "smooth" });
  }

  function step(direction: number) {
    setPlaying(false);
    moveTo((current + direction + slideCount) % slideCount);
  }

  return (
    <div className="phone-slideshow" role="region" aria-label={label}>
      <div
        className="phone-slides"
        ref={track}
        onPointerDown={() => setPlaying(false)}
        onWheel={() => setPlaying(false)}
        onScroll={(event) => {
          const element = event.currentTarget;
          if (element.clientWidth) setCurrent(Math.min(slideCount - 1, Math.max(0, Math.round(element.scrollLeft / element.clientWidth))));
        }}
      >
        {Array.from({ length: slideCount }, (_, index) => (
          <Image key={index} src={`${sourcePrefix}${index + 1}.jpg`} alt={`${label}, slide ${index + 1} of ${slideCount}`} width={720} height={900} />
        ))}
      </div>
      <div className="phone-slideshow-controls">
        <button type="button" aria-label="Previous slide" onClick={() => step(-1)}>‹</button>
        <button type="button" aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying(!playing)}>{playing ? "Ⅱ" : "▶"}</button>
        <span>{current + 1}/{slideCount}</span>
        <button type="button" aria-label="Next slide" onClick={() => step(1)}>›</button>
      </div>
    </div>
  );
}
