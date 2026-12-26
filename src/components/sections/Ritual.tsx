import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { Parallax } from "@/components/ui/Parallax";
import { ArrowIcon } from "@/components/ui/Icons";
import { formatPrice, productsForRitual, type RitualStep } from "@/lib/products";

const steps: {
  id: RitualStep;
  title: string;
  copy: string;
  image: string;
  alt: string;
  position?: string;
}[] = [
  {
    id: "cleanse",
    title: "Cleanse",
    copy: "Begin with a clean slate. A gentle wash to remove the day and prepare skin for what follows.",
    image: "/images/water-woman.jpg",
    alt: "A woman resting in water with her eyes closed and a hand on her face",
    position: "50% 30%",
  },
  {
    id: "treat",
    title: "Treat",
    copy: "A few drops of a concentrated serum, pressed in with clean fingertips. The most personal step.",
    image: "/images/oil-dropper-hand.jpg",
    alt: "A glass dropper releasing golden liquid onto the back of a hand",
    position: "50% 50%",
  },
  {
    id: "hydrate",
    title: "Hydrate",
    copy: "Comfort in a jar. A cushiony moisturizer to soften and settle every layer beneath it.",
    image: "/images/cream-jar.jpg",
    alt: "A hand holding an open jar of white cream",
    position: "50% 55%",
  },
  {
    id: "protect",
    title: "Protect",
    copy: "Seal the ritual. Close with an evening oil, and in daylight finish with a broad-spectrum sunscreen.",
    image: "/images/textures-leaves.jpg",
    alt: "Gel, cream and oil swatches beside green leaves on a light background",
    position: "50% 50%",
  },
];

export function Ritual() {
  return (
    <section id="ritual" className="section scroll-mt-20" aria-labelledby="ritual-title">
      <div className="wrap">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-4">The beauty ritual</p>
          <h2 id="ritual-title" className="display h-lg text-balance">
            Four quiet steps. <em className="text-rose">One</em> daily ritual.
          </h2>
          <p className="lede mx-auto mt-6">
            Cleanse, treat, hydrate, protect. A simple order that makes every product work as part of a whole.
          </p>
        </Reveal>

        <ol className="mt-16 space-y-20 md:mt-24 md:space-y-32">
          {steps.map((s, i) => {
            const product = productsForRitual(s.id);
            const flip = i % 2 === 1;
            return (
              <li
                key={s.id}
                className="grid items-center gap-8 md:grid-cols-12 md:gap-10"
              >
                <Reveal
                  className={`md:col-span-6 ${flip ? "md:order-2 md:col-start-7" : ""} ${i % 2 ? "md:pl-10" : "md:pr-10"}`}
                >
                  <div
                    className={`relative overflow-hidden bg-linen ${i % 2 ? "aspect-[4/5]" : "aspect-[5/6]"}`}
                  >
                    <Parallax amount={12}>
                      <Image
                        src={s.image}
                        alt={s.alt}
                        fill
                        sizes="(min-width:768px) 45vw, 100vw"
                        className="object-cover"
                        style={{ objectPosition: s.position }}
                      />
                    </Parallax>
                  </div>
                </Reveal>
                <Reveal
                  delay={150}
                  className={`md:col-span-6 ${flip ? "md:order-1 md:col-start-1" : ""} ${flip ? "md:pr-10" : "md:pl-10"}`}
                >
                  <p
                    aria-hidden
                    className="display text-[clamp(5rem,12vw,10rem)] leading-none text-sand/70 lining-nums"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="display h-lg -mt-2 md:-mt-6">{s.title}</h3>
                  <p className="lede mt-5">{s.copy}</p>
                  {product && (
                    <Link
                      href={`/product/${product.slug}`}
                      className="group mt-8 inline-flex items-center gap-4 border-t border-line pt-5 text-sm"
                    >
                      <span>
                        <span className="eyebrow block">The {s.title.toLowerCase()} step</span>
                        <span className="display mt-1 block text-2xl">
                          {product.name}
                        </span>
                        <span className="text-taupe">{formatPrice(product.price)}</span>
                      </span>
                      <span className="flex size-12 items-center justify-center rounded-full border border-espresso transition-[background-color,color,transform] duration-500 ease-luxe group-hover:translate-x-1 group-hover:bg-espresso group-hover:text-ivory">
                        <ArrowIcon />
                      </span>
                    </Link>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
