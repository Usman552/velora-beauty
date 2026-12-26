"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatPrice, variantPrice, type Product } from "@/lib/products";
import { useShop } from "./ShopProvider";
import { WishlistButton } from "./WishlistButton";
import { Rating } from "./Rating";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const { addToCart } = useShop();
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const hasChoice = product.variants.length > 1;
  const isShade = product.variants.some((v) => v.swatch);

  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-linen">
        <Link
          href={`/product/${product.slug}`}
          className="absolute inset-0 block"
          aria-label={`${product.name}, view details`}
        >
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            preload={priority}
            sizes="(min-width:1024px) 25vw, (min-width:640px) 45vw, 90vw"
            className="object-cover transition-[opacity,transform] duration-[1400ms] ease-luxe group-hover:scale-[1.04] group-hover:opacity-0 group-focus-within:opacity-0"
          />
          <Image
            src={product.altImage}
            alt=""
            fill
            sizes="(min-width:1024px) 25vw, (min-width:640px) 45vw, 90vw"
            className="object-cover opacity-0 transition-[opacity,transform] duration-[1400ms] ease-luxe group-hover:scale-[1.04] group-hover:opacity-100 group-focus-within:opacity-100"
          />
        </Link>
        {product.bestseller && (
          <span className="pointer-events-none absolute left-3 top-3 bg-ivory px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em]">
            Bestseller
          </span>
        )}
        <div className="absolute right-2 top-2">
          <WishlistButton productId={product.id} name={product.name} />
        </div>
        <button
          type="button"
          onClick={() => addToCart(product.id, variantId)}
          className="btn btn-solid absolute inset-x-3 bottom-3 min-h-12 translate-y-2 opacity-0 transition-[opacity,transform,background-color] duration-500 ease-luxe focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 max-md:translate-y-0 max-md:opacity-100"
          aria-label={`Quick add ${product.name} to bag`}
        >
          Quick Add
        </button>
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <h3 className="display h-sm text-balance sm:min-h-[2.2em]">
            <Link href={`/product/${product.slug}`} className="hover:text-rose-deep transition-colors">
              {product.name}
            </Link>
          </h3>
          <p className="shrink-0 pt-1 text-sm font-semibold tabular-nums">
            {formatPrice(variantPrice(product, variantId))}
          </p>
        </div>
        <p className="mt-1 text-sm text-taupe">{product.tagline}</p>
        <div className="mt-3 flex min-h-7 items-center justify-between gap-3">
          <Rating value={product.rating.value} count={product.rating.count} />
          {hasChoice && (
            <div
              role="radiogroup"
              aria-label={`${product.variantLabel} for ${product.name}`}
              className="flex items-center gap-1.5"
            >
              {product.variants.map((v) =>
                isShade ? (
                  <button
                    key={v.id}
                    type="button"
                    role="radio"
                    aria-checked={variantId === v.id}
                    aria-label={v.label}
                    title={v.label}
                    onClick={() => setVariantId(v.id)}
                    className={`size-5 rounded-full border-2 border-ivory ring-1 transition-shadow ${
                      variantId === v.id ? "ring-espresso" : "ring-line hover:ring-taupe"
                    }`}
                    style={{ backgroundColor: v.swatch }}
                  />
                ) : (
                  <button
                    key={v.id}
                    type="button"
                    role="radio"
                    aria-checked={variantId === v.id}
                    onClick={() => setVariantId(v.id)}
                    className={`px-2 py-0.5 text-xs transition-colors ${
                      variantId === v.id
                        ? "bg-espresso text-ivory"
                        : "text-taupe hover:text-espresso"
                    }`}
                  >
                    {v.label}
                  </button>
                ),
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
