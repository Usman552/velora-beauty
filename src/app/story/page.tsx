import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Our Story",
  description: "The idea behind Velora Beauty: fewer, better rituals.",
};

const principles = [
  { t: "Fewer, better", d: "A small edit of essentials, each with a clear place in your ritual." },
  { t: "Honest language", d: "We describe how products feel and how to use them, and avoid promises we can’t keep." },
  { t: "Quiet luxury", d: "Weighted glass, considered typography and softly finished colour." },
];

export default function StoryPage() {
  return (
    <div className="pt-28 md:pt-36">
      <section className="wrap grid items-center gap-10 pb-[var(--section-y)] lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p className="eyebrow mb-4">Our story</p>
          <h1 className="display h-xl text-balance">A quieter way to glow.</h1>
          <p className="lede mt-8">
            Velora Beauty began as a question: what would a beauty routine look like if it were
            edited with the care of a gallery? The answer is a short list of skincare and makeup
            essentials, designed to feel as good on your shelf as on your skin.
          </p>
          <p className="mt-6 max-w-lg text-sm text-taupe">
            Velora Beauty is a fictional brand created for a portfolio demonstration. The story, products
            and people described on this site are illustrative.
          </p>
          <Link href="/shop" className="btn btn-solid mt-10">
            Explore the collection <ArrowIcon />
          </Link>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden bg-linen lg:col-span-6">
          <Image
            src="/images/portrait-beige.jpg"
            alt="Portrait of a woman with natural curls against a warm beige backdrop"
            fill
            preload
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover"
            style={{ objectPosition: "50% 30%" }}
          />
        </div>
      </section>

      <section className="bg-linen">
        <div className="wrap section">
          <ul className="grid gap-10 md:grid-cols-3 md:gap-14">
            {principles.map((p, i) => (
              <li key={p.t} className="border-t border-espresso pt-6">
                <Reveal delay={i * 100}>
                  <h2 className="display h-sm">{p.t}</h2>
                  <p className="mt-3 text-cocoa">{p.d}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
