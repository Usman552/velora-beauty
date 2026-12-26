import { Reveal } from "@/components/ui/Reveal";
import { StarIcon } from "@/components/ui/Icons";

/** Sample content only. These are not statements from real customers. */
const reviews = [
  {
    product: "Velvet Hydration Cream",
    title: "Comfortable from the first use",
    body: "Rich without feeling heavy. It sits nicely under makeup and the jar feels lovely on a shelf.",
    name: "Sample reviewer A.",
  },
  {
    product: "Radiance Vitamin C Serum",
    title: "A pleasant, easy morning step",
    body: "Lightweight texture that layers well. The dropper gives a good, controlled amount every time.",
    name: "Sample reviewer B.",
  },
  {
    product: "Rose Silk Lipstick",
    title: "Soft colour, easy to wear",
    body: "The satin finish is comfortable and the shade reads as a polished everyday rose.",
    name: "Sample reviewer C.",
  },
];

export function Reviews() {
  return (
    <section className="section" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1fr_2.2fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow mb-4">Customer reviews</p>
            <h2 id="reviews-title" className="display h-lg text-balance">
              In their words.
            </h2>
            <div className="mt-8 flex items-center gap-3">
              <span className="display text-6xl leading-none">4.8</span>
              <div>
                <span className="flex text-gold" aria-hidden>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <StarIcon key={i} />
                  ))}
                </span>
                <span className="text-xs text-taupe">Sample average rating</span>
              </div>
            </div>
            <p className="mt-6 max-w-xs border-l-2 border-sand pl-4 text-sm text-taupe">
              Demonstration content. These reviews were written as samples and are not from verified
              customers.
            </p>
          </Reveal>

          <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
            {reviews.map((r, i) => (
              <li key={r.name} className="border-t border-espresso pt-6">
                <Reveal delay={i * 120}>
                  <span className="flex text-gold" aria-label="5 out of 5 sample rating">
                    {[0, 1, 2, 3, 4].map((n) => (
                      <StarIcon key={n} />
                    ))}
                  </span>
                  <h3 className="display h-sm mt-4 text-balance">“{r.title}”</h3>
                  <p className="mt-4 text-sm leading-relaxed text-cocoa">{r.body}</p>
                  <p className="mt-6 text-xs text-taupe">
                    {r.name} · {r.product}
                  </p>
                  <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-rose-deep">
                    Sample review
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
