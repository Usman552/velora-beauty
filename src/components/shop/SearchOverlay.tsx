"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useMemo, useRef, useState } from "react";
import { formatPrice, products, searchProducts } from "@/lib/products";
import { useShop } from "./ShopProvider";
import { CloseIcon, SearchIcon } from "@/components/ui/Icons";
import { useModal } from "@/components/ui/useModal";

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useShop();
  const [query, setQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => {
    setSearchOpen(false);
    setQuery("");
  }, [setSearchOpen]);
  useModal(searchOpen, close, panelRef);

  const results = useMemo(() => searchProducts(query), [query]);
  const hasQuery = query.trim().length > 0;
  const suggestions = hasQuery ? results : products.filter((p) => p.bestseller).slice(0, 4);

  return (
    <div
      className={`fixed inset-0 z-[80] ${searchOpen ? "visible" : "invisible"}`}
      aria-hidden={!searchOpen}
    >
      <div
        onClick={close}
        className={`absolute inset-0 bg-espresso/40 transition-opacity duration-500 ease-luxe ${
          searchOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search products"
        className={`absolute inset-x-0 top-0 max-h-[92dvh] overflow-y-auto bg-ivory shadow-2xl transition-transform duration-500 ease-luxe ${
          searchOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="wrap py-6 md:py-10">
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center gap-3 border-b border-espresso pb-3"
          >
            <SearchIcon />
            <label htmlFor="site-search" className="sr-only">
              Search products
            </label>
            <input
              id="site-search"
              data-autofocus
              type="search"
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search serums, creams, lipstick…"
              className="display min-h-12 w-full bg-transparent text-2xl outline-none placeholder:text-taupe/60 md:text-4xl"
            />
            <button
              type="button"
              onClick={close}
              aria-label="Close search"
              className="flex size-11 shrink-0 items-center justify-center"
            >
              <CloseIcon />
            </button>
          </form>

          <p className="eyebrow mt-8" aria-live="polite">
            {hasQuery
              ? `${results.length} result${results.length === 1 ? "" : "s"}`
              : "Popular right now"}
          </p>

          {hasQuery && results.length === 0 ? (
            <p className="mt-6 pb-8 text-taupe">
              Nothing matched “{query.trim()}”. Try “serum”, “cream” or “lipstick”.
            </p>
          ) : (
            <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-8 pb-6 md:grid-cols-4">
              {suggestions.map((p) => (
                <li key={p.id}>
                  <Link href={`/product/${p.slug}`} onClick={close} className="group block">
                    <div className="relative aspect-[4/5] overflow-hidden bg-linen">
                      <Image
                        src={p.image}
                        alt={p.imageAlt}
                        fill
                        sizes="(min-width:768px) 20vw, 45vw"
                        className="object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-105"
                      />
                    </div>
                    <p className="display mt-3 text-xl leading-tight">{p.name}</p>
                    <p className="text-sm text-taupe">{formatPrice(p.price)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {hasQuery && results.length > 0 && (
            <Link
              href={`/shop?q=${encodeURIComponent(query.trim())}`}
              onClick={close}
              className="link-line mb-6 inline-block text-xs font-semibold uppercase tracking-[0.18em]"
            >
              View all results
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
