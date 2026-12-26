import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon } from "@/components/ui/Icons";
import { matchesFilter, products, type FilterId } from "@/lib/products";

interface Category {
  id: FilterId;
  title: string;
  blurb: string;
  image: string;
  alt: string;
  position?: string;
  /** Desktop column span out of 12 and aspect for the tile. */
  span: string;
}

const categories: Category[] = [
  {
    id: "skincare",
    title: "Skincare",
    blurb: "Daily essentials, from first cleanse to last layer.",
    image: "/images/skincare-hand.jpg",
    alt: "A hand reaching for a jar of cream beside a serum bottle and a sheet mask",
    position: "50% 40%",
    span: "lg:col-span-7",
  },
  {
    id: "serums-treatments",
    title: "Serums & Treatments",
    blurb: "Concentrated steps for your ritual.",
    image: "/images/oil-dropper-dark.jpg",
    alt: "A hand holding an amber dropper bottle against a dark backdrop",
    position: "50% 35%",
    span: "lg:col-span-5",
  },
  {
    id: "moisturizers-cleansers",
    title: "Moisturizers & Cleansers",
    blurb: "Comfort you can feel from the first touch.",
    image: "/images/cream-smear.jpg",
    alt: "A soft swipe of white cream on a pale surface",
    span: "lg:col-span-5",
  },
  {
    id: "makeup",
    title: "Makeup Essentials",
    blurb: "Soft colour, finished with care.",
    image: "/images/lipstick-nude-apply.jpg",
    alt: "A hand applying nude pink lipstick",
    position: "50% 30%",
    span: "lg:col-span-7",
  },
];

export function Categories() {
  return (
    <section className="section" aria-labelledby="categories-title">
      <div className="wrap">
        <SectionHeading
          eyebrow="Shop by category"
          title={<span id="categories-title">Considered, edited, essential.</span>}
          action={{ href: "/shop", label: "Shop all" }}
        />
        <ul className="mt-12 grid gap-4 md:mt-16 md:gap-5 lg:grid-cols-12">
          {categories.map((c, i) => {
            const count = products.filter((p) => matchesFilter(p, c.id)).length;
            return (
              <li key={c.id} className={c.span}>
                <Reveal delay={(i % 2) * 120} className="h-full">
                  <Link
                    href={`/shop?collection=${c.id}`}
                    className="group relative block aspect-[4/5] overflow-hidden bg-linen sm:aspect-[16/11] lg:aspect-auto lg:h-[34rem]"
                  >
                    <Image
                      src={c.image}
                      alt={c.alt}
                      fill
                      sizes="(min-width:1024px) 58vw, 100vw"
                      className="object-cover transition-transform duration-[1600ms] ease-luxe group-hover:scale-[1.06]"
                      style={{ objectPosition: c.position }}
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/10 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 text-ivory md:p-8">
                      <div>
                        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ivory/80">
                          {count} {count === 1 ? "product" : "products"}
                        </p>
                        <h3 className="display h-md mt-2">{c.title}</h3>
                        <p className="mt-2 hidden max-w-xs text-sm text-ivory/85 sm:block">
                          {c.blurb}
                        </p>
                      </div>
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-ivory/60 transition-[background-color,color,transform] duration-500 ease-luxe group-hover:translate-x-1 group-hover:bg-ivory group-hover:text-espresso">
                        <ArrowIcon />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
