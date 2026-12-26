import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon } from "@/components/ui/Icons";
import { concernLabels, type ConcernId } from "@/lib/products";

const concerns: { id: ConcernId; blurb: string; image: string; alt: string; pos?: string }[] = [
  {
    id: "hydration",
    blurb: "Moisture-focused formulas for comfortable skin.",
    image: "/images/liquid-gold.jpg",
    alt: "Sculptural golden liquid shape on a pale yellow background",
  },
  {
    id: "uneven-tone",
    blurb: "Brightening-minded care and tone-evening makeup.",
    image: "/images/portrait-orange.jpg",
    alt: "Portrait of a woman with soft freckles and orange eye makeup",
    pos: "50% 25%",
  },
  {
    id: "texture",
    blurb: "Smoothing rituals for an even-looking finish.",
    image: "/images/skin-closeup.jpg",
    alt: "Soft close-up of a woman’s face and skin",
    pos: "50% 40%",
  },
  {
    id: "daily-skincare",
    blurb: "Simple, dependable steps for every morning and night.",
    image: "/images/skincare-set-pink.jpg",
    alt: "A flat lay of skincare products on a soft pink background",
  },
];

export function Concerns() {
  return (
    <section className="section bg-linen" aria-labelledby="concerns-title">
      <div className="wrap">
        <SectionHeading
          eyebrow="Shop by concern"
          title={<span id="concerns-title">Begin with what you notice.</span>}
        />
        <ul className="mt-12 grid grid-cols-2 gap-4 md:mt-16 lg:grid-cols-4 lg:gap-5">
          {concerns.map((c, i) => (
            <li key={c.id}>
              <Reveal delay={i * 90} className="h-full">
                <Link href={`/shop?concern=${c.id}`} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-champagne">
                    <Image
                      src={c.image}
                      alt={c.alt}
                      fill
                      sizes="(min-width:1024px) 22vw, 48vw"
                      className="object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.06]"
                      style={{ objectPosition: c.pos }}
                    />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="display h-sm">{concernLabels[c.id]}</h3>
                      <p className="mt-1 hidden text-sm text-taupe sm:block">{c.blurb}</p>
                    </div>
                    <span className="mt-1 transition-transform duration-500 ease-luxe group-hover:translate-x-1">
                      <ArrowIcon />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-2xl text-xs text-taupe">
          Our guidance is general and for inspiration only. It is not medical advice and does not
          promise results. Speak with a qualified professional about skin conditions.
        </p>
      </div>
    </section>
  );
}
