import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductPurchase } from "@/components/shop/ProductPurchase";
import { ProductCard } from "@/components/shop/ProductCard";
import { Rating } from "@/components/shop/Rating";
import { getProduct, products, filterLabels } from "@/lib/products";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.tagline}. ${p.description}`,
    openGraph: { images: [{ url: p.image }] },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.id !== product.id && p.collection === product.collection)
    .concat(products.filter((p) => p.id !== product.id && p.collection !== product.collection))
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image,
    brand: { "@type": "Brand", name: "Velora Beauty (fictional)" },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: (product.price / 100).toFixed(2),
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div className="pt-28 md:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="text-xs text-taupe">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-espresso">Home</Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link
                href={`/shop?collection=${product.collection}`}
                className="hover:text-espresso"
              >
                {filterLabels[product.collection]}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-espresso">{product.name}</li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="grid grid-cols-2 gap-3 lg:col-span-7">
            <div className="relative col-span-2 aspect-[4/5] overflow-hidden bg-linen sm:aspect-[5/6]">
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                preload
                sizes="(min-width:1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden bg-linen">
              <Image
                src={product.altImage}
                alt={`${product.name}, alternate view`}
                fill
                sizes="(min-width:1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">{filterLabels[product.collection]}</p>
              <h1 className="display h-lg mt-3 text-balance">{product.name}</h1>
              <p className="mt-3 text-taupe">{product.tagline}</p>
              <div className="mt-4">
                <Rating value={product.rating.value} count={product.rating.count} />
                <p className="mt-1 text-[0.7rem] text-taupe">Sample rating (demo data)</p>
              </div>

              <div className="mt-8 border-t border-line pt-8">
                <ProductPurchase product={product} />
              </div>

              <p className="mt-8 text-sm leading-relaxed text-cocoa">{product.description}</p>

              <div className="mt-8 divide-y divide-line border-y border-line">
                <details className="group py-5" open>
                  <summary className="flex cursor-pointer list-none items-center justify-between text-[0.72rem] font-semibold uppercase tracking-[0.18em]">
                    Details
                    <span aria-hidden className="transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-cocoa marker:text-sand">
                    {product.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </details>
                <details className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-[0.72rem] font-semibold uppercase tracking-[0.18em]">
                    How to use
                    <span aria-hidden className="transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 text-sm text-cocoa">{product.howToUse}</p>
                </details>
                <details className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-[0.72rem] font-semibold uppercase tracking-[0.18em]">
                    Shipping &amp; returns
                    <span aria-hidden className="transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 text-sm text-cocoa">
                    This is a demo store and nothing ships.{" "}
                    <Link href="/info/shipping-returns" className="underline underline-offset-2">
                      Read the sample policy
                    </Link>
                    .
                  </p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="section" aria-labelledby="related-title">
        <div className="wrap">
          <h2 id="related-title" className="display h-md">
            Complete the ritual
          </h2>
          <ul className="mt-10 grid grid-cols-1 gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
