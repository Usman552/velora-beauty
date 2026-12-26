"use client";

import { useState } from "react";
import { formatPrice, variantPrice, type Product } from "@/lib/products";
import { useShop } from "./ShopProvider";
import { QuantityStepper } from "./QuantityStepper";
import { WishlistButton } from "./WishlistButton";

export function ProductPurchase({ product }: { product: Product }) {
  const { addToCart } = useShop();
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [qty, setQty] = useState(1);
  const unit = variantPrice(product, variantId);
  const selected = product.variants.find((v) => v.id === variantId);

  return (
    <div>
      <p className="display h-md" aria-live="polite">
        {formatPrice(unit)}
      </p>

      {product.variants.length > 1 || product.variants[0].swatch ? (
        <fieldset className="mt-8">
          <legend className="eyebrow mb-3">
            {product.variantLabel}: <span className="text-espresso normal-case tracking-normal">{selected?.label}</span>
          </legend>
          <div className="flex flex-wrap gap-3">
            {product.variants.map((v) => {
              const active = v.id === variantId;
              return (
                <label key={v.id} className="cursor-pointer">
                  <input
                    type="radio"
                    name="variant"
                    value={v.id}
                    checked={active}
                    onChange={() => setVariantId(v.id)}
                    className="peer sr-only"
                  />
                  {v.swatch ? (
                    <span
                      title={v.label}
                      className="flex size-11 items-center justify-center rounded-full border border-line peer-checked:border-espresso peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-espresso"
                    >
                      <span className="size-8 rounded-full" style={{ backgroundColor: v.swatch }} />
                      <span className="sr-only">{v.label}</span>
                    </span>
                  ) : (
                    <span className="flex min-h-12 items-center border border-line px-5 text-sm transition-colors peer-checked:border-espresso peer-checked:bg-espresso peer-checked:text-ivory peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-espresso hover:border-espresso">
                      {v.label}
                    </span>
                  )}
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <QuantityStepper value={qty} min={1} label={product.name} onChange={setQty} />
        <button
          type="button"
          className="btn btn-solid min-w-0 flex-1"
          onClick={() => addToCart(product.id, variantId, qty)}
        >
          Add to bag — {formatPrice(unit * qty)}
        </button>
        <WishlistButton
          productId={product.id}
          name={product.name}
          className="border border-line"
        />
      </div>
    </div>
  );
}
