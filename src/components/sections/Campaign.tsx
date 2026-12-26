"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowIcon } from "@/components/ui/Icons";

/**
 * Full-width editorial moment. As the section crosses the viewport the portrait
 * wipes from the first frame to the second while the headline words drift apart.
 */
export function Campaign() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const scrollTrigger = {
        trigger: el,
        start: "top 85%",
        end: "bottom 25%",
        scrub: 0.8,
      };
      gsap.fromTo(
        el.querySelector("[data-top]"),
        { clipPath: "inset(0% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 100% 0%)", ease: "none", scrollTrigger },
      );
      gsap.fromTo(
        el.querySelector("[data-frame]"),
        { scale: 1.12 },
        { scale: 1, ease: "none", scrollTrigger },
      );
      gsap.fromTo(el.querySelector("[data-l]"), { xPercent: -8 }, { xPercent: 0, ease: "none", scrollTrigger });
      gsap.fromTo(el.querySelector("[data-r]"), { xPercent: 8 }, { xPercent: 2, ease: "none", scrollTrigger });
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      aria-labelledby="campaign-title"
      className="on-dark relative isolate overflow-hidden bg-espresso text-ivory"
    >
      <div className="wrap section relative flex min-h-[46rem] flex-col items-center justify-center">
        <h2
          id="campaign-title"
          className="display pointer-events-none z-0 mb-8 w-full select-none text-[clamp(3.6rem,17vw,5.5rem)] font-light uppercase leading-[0.88] tracking-[0.02em] md:absolute md:inset-x-0 md:top-1/2 md:mb-0 md:-translate-y-1/2 md:px-[var(--gutter)] md:text-[clamp(4.5rem,9vw,10rem)]"
        >
          <span data-l className="block whitespace-nowrap text-left">Quiet</span>
          <span data-r className="block whitespace-nowrap text-right italic text-sand">Glamour</span>
        </h2>

        <div
          data-frame
          className="relative z-10 aspect-[4/5] w-[min(78vw,26rem)] overflow-hidden bg-cocoa md:w-[min(30vw,28rem)]"
        >
          <Image
            src="/images/portrait-beige.jpg"
            alt="Portrait of a woman with natural curls and glowing skin against a warm beige backdrop"
            fill
            sizes="(min-width:768px) 34vw, 78vw"
            className="object-cover"
            style={{ objectPosition: "50% 30%" }}
          />
          <div data-top className="absolute inset-0">
            <Image
              src="/images/portrait-red-lips.jpg"
              alt="Portrait of a woman with a red lip and light hair, hands framing her face"
              fill
              sizes="(min-width:768px) 34vw, 78vw"
              className="object-cover"
              style={{ objectPosition: "50% 25%" }}
            />
          </div>
        </div>

        <div className="relative z-20 mt-14 flex max-w-md flex-col items-center text-center">
          <p className="eyebrow !text-ivory/60">The editorial</p>
          <p className="mt-4 text-ivory/85">
            Skin first, colour second. A softly finished edit of makeup essentials designed to look
            like you, only more.
          </p>
          <Link href="/shop?collection=makeup" className="btn btn-outline-light mt-8">
            Shop Makeup Essentials
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
