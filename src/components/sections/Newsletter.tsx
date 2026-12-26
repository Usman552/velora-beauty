import Image from "next/image";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { Reveal } from "@/components/ui/Reveal";

export function Newsletter() {
  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-title"
      className="bg-blush"
    >
      <div className="grid lg:grid-cols-2">
        <div className="wrap flex items-center py-20 lg:max-w-none lg:py-0 lg:pl-[max(var(--gutter),calc((100vw-88rem)/2+var(--gutter)))] lg:pr-20">
          <Reveal className="w-full max-w-xl">
            <p className="eyebrow mb-4">The Velora letter</p>
            <h2 id="newsletter-title" className="display h-lg text-balance">
              Rituals, delivered with care.
            </h2>
            <p className="lede mt-6">
              Early access to new arrivals, seasonal rituals and private previews. Occasional,
              never noisy.
            </p>
            <div className="mt-8">
              <NewsletterForm />
            </div>
            <p className="mt-2 text-xs text-taupe">
              By subscribing you agree to receive emails from Velora Beauty. Unsubscribe at any
              time.
            </p>
          </Reveal>
        </div>
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[34rem]">
          <Image
            src="/images/lips-closeup.jpg"
            alt="Close-up of a woman’s lips with a warm glossy finish"
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover"
            style={{ objectPosition: "50% 40%" }}
          />
        </div>
      </div>
    </section>
  );
}
