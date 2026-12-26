"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/shop/ProductCard";
import {
  concernLabels,
  filterLabels,
  isConcernId,
  isFilterId,
  matchesFilter,
  products,
  searchProducts,
  type FilterId,
} from "@/lib/products";

const filterOrder: FilterId[] = [
  "all",
  "skincare",
  "serums-treatments",
  "moisturizers-cleansers",
  "makeup",
];

function href(next: { collection?: FilterId; concern?: string; q?: string; bestsellers?: boolean }) {
  const sp = new URLSearchParams();
  if (next.collection && next.collection !== "all") sp.set("collection", next.collection);
  if (next.concern) sp.set("concern", next.concern);
  if (next.q) sp.set("q", next.q);
  if (next.bestsellers) sp.set("bestsellers", "1");
  const s = sp.toString();
  return s ? `/shop?${s}` : "/shop";
}

export function ShopView() {
  const params = useSearchParams();
  const sp = {
    collection: params.get("collection") ?? undefined,
    concern: params.get("concern") ?? undefined,
    q: params.get("q") ?? undefined,
    bestsellers: params.get("bestsellers") ?? undefined,
  };
  const collection: FilterId = isFilterId(sp.collection) ? sp.collection : "all";
  const concern = isConcernId(sp.concern) ? sp.concern : undefined;
  const q = (sp.q ?? "").trim().slice(0, 80);
  const onlyBest = sp.bestsellers === "1";

  const base = q ? searchProducts(q) : products;
  const items = base.filter(
    (p) =>
      matchesFilter(p, collection) &&
      (!concern || p.concerns.includes(concern)) &&
      (!onlyBest || p.bestseller),
  );

  const title = q
    ? `Results for “${q}”`
    : onlyBest
      ? "Bestsellers"
      : concern
        ? concernLabels[concern]
        : filterLabels[collection] === "All"
          ? "Shop All"
          : filterLabels[collection];

  return (
    <div className="pb-[var(--section-y)] pt-32 md:pt-40">
      <div className="wrap">
        <p className="eyebrow mb-4">The collection</p>
        <h1 className="display h-lg">{title}</h1>

        <nav
          aria-label="Filter products"
          className="mt-10 flex gap-2 overflow-x-auto border-b border-line pb-5 scrollbar-none"
        >
          {filterOrder.map((f) => {
            const active = collection === f && !onlyBest;
            return (
              <Link
                key={f}
                href={href({ collection: f, concern, q })}
                aria-current={active ? "page" : undefined}
                className={`shrink-0 border px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${
                  active
                    ? "border-espresso bg-espresso text-ivory"
                    : "border-line hover:border-espresso"
                }`}
              >
                {filterLabels[f]}
              </Link>
            );
          })}
        </nav>

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-taupe">
          <span aria-live="polite">
            {items.length} {items.length === 1 ? "product" : "products"}
          </span>
          {(concern || q || onlyBest) && (
            <Link
              href={href({ collection })}
              className="link-line link-line-in text-espresso"
            >
              Clear {concern ? `“${concernLabels[concern]}”` : q ? "search" : "bestsellers"}
            </Link>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-20 flex flex-col items-center text-center">
            <p className="display h-md">Nothing here yet</p>
            <p className="mt-3 max-w-sm text-taupe">
              We couldn’t find products matching those filters. Try a different category.
            </p>
            <Link href="/shop" className="btn btn-solid mt-8">
              View all products
            </Link>
          </div>
        ) : (
          <ul className="mt-10 grid grid-cols-1 gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((p, i) => (
              <li key={p.id}>
                <ProductCard product={p} priority={i < 4} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
