"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowIcon } from "@/components/ui/Icons";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

type Slide =
  | {
      kind: "photo";
      src: string;
      alt: string;
      position: string;
      origin: string;
      label: string;
      title: string;
      href: string;
      cta: string;
    }
  | { kind: "scene"; label: string; title: string; href: string; cta: string };

const photoSlides: Record<string, Slide> = {
  skin: {
    kind: "photo",
    src: "/images/portrait-beige.jpg",
    alt: "Portrait of a woman with natural curls and glowing skin against a warm beige backdrop",
    position: "62% 30%",
    origin: "65% 40%",
    label: "Skin",
    title: "Glow that starts with your ritual",
    href: "/shop?collection=skincare",
    cta: "Shop skincare",
  },
  bottle: {
    kind: "photo",
    src: "/images/serum-hand.jpg",
    alt: "A hand holding an amber glass dropper bottle against a dark slate backdrop",
    position: "70% 50%",
    origin: "72% 45%",
    label: "The Detail",
    title: "Amber glass, made to be held",
    href: "/shop?collection=serums-treatments",
    cta: "Shop serums",
  },
  colour: {
    kind: "photo",
    src: "/images/lipstick-nude-apply.jpg",
    alt: "A hand applying a nude pink lipstick against a dark backdrop",
    position: "70% 30%",
    origin: "75% 35%",
    label: "Colour",
    title: "Soft colour, finished with care",
    href: "/shop?collection=makeup",
    cta: "Shop makeup",
  },
};

const sceneSlide: Slide = {
  kind: "scene",
  label: "The Signature",
  title: "Radiance Vitamin C Serum",
  href: "/product/radiance-vitamin-c-serum",
  cta: "Shop the serum",
};

const SLIDE_MS = 7000;

function canUseWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    const ok = !!(c.getContext("webgl2") || c.getContext("webgl"));
    const weak = (navigator.hardwareConcurrency ?? 8) <= 2;
    return ok && !weak;
  } catch {
    return false;
  }
}

/**
 * A cinematic hero: a short campaign reel of real beauty photographs plus one dark-studio 3D bottle.
 *
 * One persistent headline and CTA sit over every shot, so the page is always readable and shoppable.
 * Each shot slowly pushes in (a camera move), crossfades to the next, and carries its own caption.
 * The reel advances by itself, pauses while you use its controls, and never advances for visitors who
 * prefer reduced motion. On scroll the camera keeps pushing in and the frame dissolves into the page.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const cam = useRef<HTMLDivElement>(null);
  const wash = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [has3d, setHas3d] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [mount3d, setMount3d] = useState(false);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);

  const slides: Slide[] = has3d
    ? [photoSlides.skin, sceneSlide, photoSlides.bottle, photoSlides.colour]
    : [photoSlides.skin, photoSlides.bottle, photoSlides.colour];
  const count = slides.length;
  const current = Math.min(index, count - 1);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    let t: number | undefined;
    if (!mq.matches && canUseWebGL()) {
      setHas3d(true);
      // warm the 3D scene up in the background while the first shot plays
      t = window.setTimeout(() => setMount3d(true), 2500);
    }
    return () => {
      mq.removeEventListener("change", onChange);
      if (t) window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let intersecting = true;
    const update = () => setInView(intersecting && !document.hidden);
    const io = new IntersectionObserver(([e]) => {
      intersecting = e.isIntersecting;
      update();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  // Scroll: the camera keeps pushing in and the frame dissolves into the page.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const trigger = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(cam.current, { scale: 1.3, ease: "power1.in", scrollTrigger: trigger });
      gsap.to(wash.current, { opacity: 1, ease: "none", scrollTrigger: { ...trigger, start: "25% top" } });
      gsap.to(copy.current, {
        yPercent: -10,
        opacity: 0,
        ease: "none",
        scrollTrigger: { ...trigger, end: "55% top" },
      });
    });
    return () => mm.revert();
  }, []);

  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  const running = !paused && inView && !reduced;
  const slide = slides[current];

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label="Velora Beauty campaign"
      className="relative isolate h-[100svh] min-h-[40rem] overflow-hidden bg-espresso"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        pointer.current.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        pointer.current.y = ((e.clientY - r.top) / r.height) * 2 - 1;
      }}
    >
      <div ref={cam} className="absolute inset-0 will-change-transform">
        {slides.map((s, i) => {
          const active = i === current;
          return (
            <div
              key={s.kind === "photo" ? s.src : "scene"}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!active}
              className={`hs absolute inset-0 transition-opacity duration-[1400ms] ease-out ${active ? "is-on opacity-100" : "opacity-0"}`}
            >
              {s.kind === "photo" ? (
                <div className="hs-zoom absolute inset-0" style={{ transformOrigin: s.origin }}>
                  <Image
                    src={s.src}
                    alt={active ? s.alt : ""}
                    fill
                    preload={i === 0}
                    sizes="100vw"
                    className="object-cover"
                    style={{ objectPosition: s.position }}
                  />
                </div>
              ) : (
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(55% 70% at 72% 52%, #6a4529 0%, #2f1d12 55%, #170e09 100%)",
                  }}
                >
                  {mount3d && (
                    <HeroScene
                      active={active && inView}
                      pointer={pointer}
                      reducedMotion={reduced}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Legibility: a left-hand shade for the type, and a top shade for the navigation */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(33,21,15,0.78)_0%,rgba(33,21,15,0.45)_38%,rgba(33,21,15,0)_68%)] max-lg:bg-[linear-gradient(0deg,rgba(33,21,15,0.92)_0%,rgba(33,21,15,0.6)_42%,rgba(33,21,15,0)_75%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-espresso/65 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(58%_72%_at_100%_100%,rgba(33,21,15,0.94),rgba(33,21,15,0.6)_42%,rgba(33,21,15,0)_78%)] lg:block"
      />
      <div ref={wash} aria-hidden className="pointer-events-none absolute inset-0 bg-ivory opacity-0" />

      {/* Persistent headline and call to action */}
      <div className="wrap pointer-events-none absolute inset-x-0 bottom-0 z-10">
        <div
          ref={copy}
          className="pointer-events-auto pb-16 text-ivory lg:max-w-[min(34rem,40vw)] lg:pb-[clamp(3rem,9svh,6rem)]"
        >
          <p
            className="hero-fade eyebrow mb-5 flex items-center gap-4 !text-ivory/85"
            style={{ animationDelay: "0.5s" }}
          >
            <span aria-hidden className="h-px w-8 bg-current opacity-60" />
            The Art of Everyday Beauty
          </p>
          <h1 className="display text-[clamp(3rem,13vw,4.4rem)] font-light leading-[1] tracking-[-0.01em] sm:text-[clamp(3.4rem,9vw,5.2rem)] lg:text-[clamp(3.2rem,5.6vw,6.4rem)]">
            {["Your Skin.", "Your Kind"].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <span className="hero-rise block" style={{ animationDelay: `${0.7 + i * 0.15}s` }}>
                  {line}
                </span>
              </span>
            ))}
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="hero-rise block" style={{ animationDelay: "1s" }}>
                of <em className="text-blush">Glow.</em>
              </span>
            </span>
          </h1>
          <p
            className="hero-fade mt-6 max-w-sm text-[1.02rem] leading-relaxed text-ivory/90"
            style={{ animationDelay: "1.3s" }}
          >
            Thoughtfully curated skincare for your everyday ritual.
          </p>
          <div
            className="hero-fade mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8"
            style={{ animationDelay: "1.45s" }}
          >
            <Link href="/shop" className="btn btn-light group">
              Discover the Collection
              <span className="transition-transform duration-500 ease-luxe group-hover:translate-x-1">
                <ArrowIcon />
              </span>
            </Link>
            <Link
              href="/#ritual"
              className="link-line self-start text-[0.72rem] font-semibold uppercase tracking-[0.18em]"
            >
              Explore our ritual
            </Link>
          </div>
        </div>
      </div>

      {/* Reel controls and per-shot caption */}
      <div
        className="absolute inset-x-[var(--gutter)] bottom-5 z-20 text-ivory lg:inset-x-auto lg:right-[var(--gutter)] lg:bottom-[clamp(2.5rem,8svh,5rem)] lg:w-[22rem]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div key={current} className="hero-caption mb-6 hidden lg:block">
          <p className="eyebrow !text-ivory/70">
            {String(current + 1).padStart(2, "0")} — {slide.label}
          </p>
          <p className="display mt-2 text-3xl leading-tight">{slide.title}</p>
          <Link
            href={slide.href}
            className="link-line mt-4 inline-block text-[0.72rem] font-semibold uppercase tracking-[0.18em]"
          >
            {slide.cta}
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-1 gap-2" role="tablist" aria-label="Choose a shot">
            {slides.map((s, i) => (
              <button
                key={s.kind === "photo" ? s.src : "scene"}
                type="button"
                role="tab"
                aria-selected={i === current}
                aria-label={`Shot ${i + 1}: ${s.label}`}
                onClick={() => go(i)}
                className="group relative h-6 flex-1"
              >
                <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ivory/35" />
                <span
                  key={`${i}-${current}`}
                  className={`absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 origin-left bg-ivory ${
                    i === current && !reduced ? "hero-bar" : ""
                  }`}
                  style={{
                    transform:
                      i < current || (i === current && reduced)
                        ? "scaleX(1)"
                        : i === current
                          ? undefined
                          : "scaleX(0)",
                    animationPlayState: running ? "running" : "paused",
                  }}
                  onAnimationEnd={i === current ? next : undefined}
                />
              </button>
            ))}
          </div>
          <div className="hidden gap-2 lg:flex">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous shot"
              className="flex size-11 items-center justify-center rounded-full border border-ivory/40 transition-colors hover:bg-ivory hover:text-espresso"
            >
              <span className="rotate-180">
                <ArrowIcon />
              </span>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next shot"
              className="flex size-11 items-center justify-center rounded-full border border-ivory/40 transition-colors hover:bg-ivory hover:text-espresso"
            >
              <ArrowIcon />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .hs-zoom { transform: scale(1); }
        .hs.is-on .hs-zoom { animation: hsPush 9s cubic-bezier(.25,.55,.25,1) forwards; }
        .hero-bar { animation: heroBar ${SLIDE_MS}ms linear forwards; }
        .hero-caption { animation: heroFade 1s var(--ease-luxe) 0.5s both; }
        .hero-rise { transform: translateY(105%); animation: heroRise 1.2s var(--ease-luxe) forwards; }
        .hero-fade { opacity: 0; transform: translateY(12px); animation: heroFade 1s var(--ease-luxe) forwards; }
        @keyframes hsPush { from { transform: scale(1.02); } to { transform: scale(1.14); } }
        @keyframes heroBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes heroRise { to { transform: none; } }
        @keyframes heroFade { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
      `}</style>
    </section>
  );
}
