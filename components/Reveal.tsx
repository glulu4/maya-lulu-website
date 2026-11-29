"use client";

import { useEffect } from "react";

const REVEAL_SELECTOR = "[data-reveal]";
const VISIBLE_CLASS = "in";

/** Fades in every element marked with `data-reveal` as it scrolls into view. */
export default function Reveal() {
  useEffect(() => {
    const targets = document.querySelectorAll(REVEAL_SELECTOR);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add(VISIBLE_CLASS);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return null;
}
