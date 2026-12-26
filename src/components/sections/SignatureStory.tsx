"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowIcon } from "@/components/ui/Icons";
import { formatPrice, getProduct } from "@/lib/products";

const steps = [
  {
    kicker: "The signature",
    title: "Radiance Vitamin C Serum",
    body: "A lightweight serum in amber glass, designed as the treat step of a morning ritual. A fictional demonstration product, shown here to tell a story.",
    image: "/images/oil-dropper-dark.jpg",
    alt: "A hand squeezing a glass dropper above an amber bottle against a dark backdrop",
    pos: "50% 40%",
  },
  {
    kicker: "Texture",
    title: "Light on the skin, golden in the glass",
    body: "Sample formula notes describe a fluid, fast-absorbing texture that layers easily beneath moisturizer and sunscreen.",
    image: "/images/textures-beige.jpg",
    alt: "Close-up of gel, cream and oil textures on a soft beige background",
    pos: "42% 50%",
  },
  {
    kicker: "Ingredients",
    title: "Botanical by inspiration",
    body: "Demonstration formula notes pair a vitamin C derivative with glycerin and plant extracts. Ingredient lists on this site are sample content, not verified product data.",
    image: "/images/leaf-droplets.jpg",
    alt: "Green leaf covered with fine water droplets",
    pos: "50% 50%",
  },
  {
    kicker: "How to use",
    title: "Two to three drops, every morning",
    body: "Press into clean, dry skin before moisturizer. Follow with sunscreen in daylight. Patch test new products.",
    image: "/images/serum-hand.jpg",
    alt: "A hand holding an amber dropper bottle of serum",
    pos: "50% 40%",
  },
];

export function SignatureStory() {
  const product = getProduct("radiance-vitamin-c-serum")!;
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const update = () => setPinned(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section aria-labelledby="story-title" className="bg-espresso text-ivory on-dark">
      <div className="wrap pt-[var(--section-y)]">
        <p className="eyebrow !text-ivory/60">Signature product story</p>
        <h2 id="story-title" className="display h-lg mt-4 max-w-3xl text-balance">
          One bottle, <em className="text-sand">considered</em> from every angle.
        </h2>
      </div>
      {pinned ? <PinnedStory productPrice={product.price} /> : <StackedStory productPrice={product.price} />}
    </section>
  );
}

function Cta({ price }: { price: number }) {
  return (
    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
      <Link href="/product/radiance-vitamin-c-serum" className="btn btn-light">
        Shop the serum — {formatPrice(price)}
        <ArrowIcon />
      </Link>
      <span className="text-xs text-ivory/60">Demonstration product</span>
    </div>
  );
}

function StackedStory({ productPrice }: { productPrice: number }) {
  return (
    <div className="wrap section !pt-14 md:!pt-20">
      <ol className="space-y-16 md:space-y-24">
        {steps.map((s, i) => (
          <li key={s.kicker} className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
            <div
              className={`relative aspect-[4/5] overflow-hidden bg-cocoa md:aspect-[5/6] ${i % 2 ? "md:order-2" : ""}`}
            >
              <Image
                src={s.image}
                alt={s.alt}
                fill
                sizes="(min-width:768px) 45vw, 100vw"
                className="object-cover"
                style={{ objectPosition: s.pos }}
              />
            </div>
            <div>
              <p className="eyebrow !text-ivory/60">
                {String(i + 1).padStart(2, "0")} — {s.kicker}
              </p>
              <h3 className="display h-md mt-4 text-balance">{s.title}</h3>
              <p className="mt-5 max-w-md text-ivory/80">{s.body}</p>
              {i === steps.length - 1 && <Cta price={productPrice} />}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function PinnedStory({ productPrice }: { productPrice: number }) {
  const root = useRef<HTMLDivElement>(null);

  // Layout effect: the pin-spacer must be reverted before React removes this node.
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const imgs = gsap.utils.toArray<HTMLElement>("[data-img]");
      const texts = gsap.utils.toArray<HTMLElement>("[data-text]");
      const dots = gsap.utils.toArray<HTMLElement>("[data-dot]");
      const bar = el.querySelector<HTMLElement>("[data-bar]");

      gsap.set(imgs.slice(1), { autoAlpha: 0, scale: 1.16 });
      gsap.set(texts.slice(1), { autoAlpha: 0, y: 36 });
      gsap.set(imgs[0], { scale: 1.02 });

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: el,
          start: "top top+=0",
          end: () => `+=${window.innerHeight * (steps.length - 1) * 0.95}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      });

      for (let i = 1; i < steps.length; i++) {
        const at = (i - 1) * 1.6;
        // Camera push on the outgoing frame, reveal on the incoming one.
        tl.to(imgs[i - 1], { autoAlpha: 0, scale: 1.12, duration: 1 }, at + 0.4);
        tl.to(imgs[i], { autoAlpha: 1, scale: 1, duration: 1.1 }, at + 0.4);
        tl.to(texts[i - 1], { autoAlpha: 0, y: -28, duration: 0.5 }, at + 0.2);
        tl.to(texts[i], { autoAlpha: 1, y: 0, duration: 0.7 }, at + 0.85);
        tl.to(dots[i], { opacity: 1, scaleX: 1, duration: 0.4 }, at + 0.6);
        tl.to(dots[i - 1], { opacity: 0.35, duration: 0.4 }, at + 0.6);
      }
      if (bar) {
        tl.fromTo(bar, { scaleY: 0 }, { scaleY: 1, ease: "none", duration: tl.duration() }, 0);
      }
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative h-svh">
      <div className="wrap grid h-full grid-cols-12 items-center gap-10 pb-10 pt-24">
        <div className="relative col-span-6 h-[min(72svh,46rem)] overflow-hidden bg-cocoa">
          {steps.map((s, i) => (
            <div key={s.kicker} data-img className="absolute inset-0 will-change-transform">
              <Image
                src={s.image}
                alt={s.alt}
                fill
                sizes="45vw"
                preload={i === 0}
                className="object-cover"
                style={{ objectPosition: s.pos }}
              />
            </div>
          ))}
        </div>
        <div className="relative col-span-6 flex h-[min(72svh,46rem)] items-center pl-6 xl:pl-14">
          <span
            aria-hidden
            className="absolute left-0 top-[12%] h-[76%] w-px bg-ivory/15"
          >
            <span data-bar className="block h-full w-px origin-top bg-sand" />
          </span>
          <div className="relative w-full">
            <div className="grid">
            {steps.map((s, i) => (
              <div key={s.kicker} data-text className="[grid-area:1/1] self-center">
                <p className="eyebrow !text-ivory/60">
                  {String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")} — {s.kicker}
                </p>
                <h3 className="display h-md mt-4 text-balance">{s.title}</h3>
                <p className="mt-5 max-w-md text-ivory/80">{s.body}</p>
                {i === steps.length - 1 && <Cta price={productPrice} />}
              </div>
            ))}
            </div>
            <div className="mt-14 flex gap-2" aria-hidden>
              {steps.map((s, i) => (
                <span
                  key={s.kicker}
                  data-dot
                  className="h-0.5 w-10 origin-left bg-ivory"
                  style={{ opacity: i === 0 ? 1 : 0.35 }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
