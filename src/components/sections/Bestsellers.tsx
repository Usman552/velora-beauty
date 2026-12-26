import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/shop/ProductCard";
import { bestsellers } from "@/lib/products";

export function Bestsellers() {
  const items = bestsellers();
  return (
    <section
      id="bestsellers"
      className="section bg-linen"
      aria-labelledby="bestsellers-title"
    >
      <div className="wrap">
        <SectionHeading
          eyebrow="Bestsellers"
          title={<span id="bestsellers-title">The rituals people return to.</span>}
          action={{ href: "/shop?bestsellers=1", label: "View all bestsellers" }}
        />
        <ul className="mt-12 grid grid-cols-1 gap-x-5 gap-y-14 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {items.map((p, i) => (
            <li key={p.id}>
              <Reveal delay={(i % 3) * 100} className="h-full">
                <ProductCard product={p} />
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-center text-xs text-taupe">
          Velora Beauty is a fictional demonstration brand. Products, prices and ratings are sample content.
        </p>
      </div>
    </section>
  );
}
