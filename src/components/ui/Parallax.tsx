"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ParallaxProps {
  children: ReactNode;
  /** Total travel in percent of the element height; the image is oversized to cover it. */
  amount?: number;
  className?: string;
}

/**
 * Slow vertical drift on an image inside an overflow-hidden frame.
 * The frame crops; this wrapper is oversized so edges never show.
 */
export function Parallax({ children, amount = 10, className = "" }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // yPercent is relative to this (oversized) element; scale so travel never exceeds the slack.
      const travel = ((amount / 2) * 100) / (100 + amount);
      gsap.fromTo(
        el,
        { yPercent: -travel },
        {
          yPercent: travel,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });
    return () => mm.revert();
  }, [amount]);

  return (
    <div
      ref={ref}
      className={`absolute left-0 w-full will-change-transform ${className}`}
      style={{ top: `-${amount / 2}%`, height: `${100 + amount}%` }}
    >
      {children}
    </div>
  );
}
