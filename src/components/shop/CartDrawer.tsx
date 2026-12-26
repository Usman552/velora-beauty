"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef } from "react";
import { formatPrice, getProductById, variantPrice } from "@/lib/products";
import { useShop } from "./ShopProvider";
import { QuantityStepper } from "./QuantityStepper";
import { CloseIcon } from "@/components/ui/Icons";
import { useModal } from "@/components/ui/useModal";

export function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    lines,
    hydrated,
    subtotal,
    itemCount,
    setQuantity,
    removeFromCart,
  } = useShop();
  const panelRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setCartOpen(false), [setCartOpen]);
  useModal(cartOpen, close, panelRef);

  return (
    <div
      className={`fixed inset-0 z-[70] ${cartOpen ? "visible" : "invisible"}`}
      aria-hidden={!cartOpen}
    >
      <div
        onClick={close}
        className={`absolute inset-0 bg-espresso/40 transition-opacity duration-500 ease-luxe ${
          cartOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[28rem] flex-col bg-ivory shadow-2xl transition-transform duration-500 ease-luxe ${
          cartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-[4.5rem] shrink-0 items-center justify-between border-b border-line px-6">
          <h2 className="display text-2xl">
            Your Bag{" "}
            <span className="font-sans text-sm text-taupe">
              ({hydrated ? itemCount : 0})
            </span>
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close bag"
            data-autofocus
            className="-mr-2 flex size-11 items-center justify-center"
          >
            <CloseIcon />
          </button>
        </div>

        {!hydrated ? (
          <div className="flex-1 space-y-4 p-6" aria-busy="true" aria-label="Loading bag">
            <div className="skeleton h-24" />
            <div className="skeleton h-24" />
          </div>
        ) : lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="display h-sm">Your bag is empty</p>
            <p className="mt-3 max-w-[18rem] text-sm text-taupe">
              Discover thoughtfully curated essentials for your everyday ritual.
            </p>
            <Link href="/shop" onClick={close} className="btn btn-solid mt-8">
              Explore the collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {lines.map((line) => {
                const p = getProductById(line.productId);
                if (!p) return null;
                const v = p.variants.find((x) => x.id === line.variantId);
                return (
                  <li
                    key={`${line.productId}-${line.variantId}`}
                    className="grid grid-cols-[5.5rem_1fr] gap-4 py-5"
                  >
                    <Link
                      href={`/product/${p.slug}`}
                      onClick={close}
                      className="relative aspect-[4/5] overflow-hidden bg-linen"
                    >
                      <Image
                        src={p.image}
                        alt={p.imageAlt}
                        fill
                        sizes="88px"
                        className="object-cover"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <Link
                            href={`/product/${p.slug}`}
                            onClick={close}
                            className="display text-xl leading-tight"
                          >
                            {p.name}
                          </Link>
                          {v && (
                            <p className="mt-0.5 text-xs text-taupe">
                              {p.variantLabel}: {v.label}
                            </p>
                          )}
                        </div>
                        <p className="text-sm font-medium">
                          {formatPrice(variantPrice(p, line.variantId) * line.quantity)}
                        </p>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <QuantityStepper
                          compact
                          value={line.quantity}
                          label={p.name}
                          onChange={(q) =>
                            setQuantity(line.productId, line.variantId, q)
                          }
                        />
                        <button
                          type="button"
                          onClick={() => removeFromCart(line.productId, line.variantId)}
                          className="link-line link-line-in text-xs text-taupe"
                          aria-label={`Remove ${p.name} from bag`}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="shrink-0 border-t border-line bg-ivory px-6 pb-6 pt-5">
              <div className="flex items-baseline justify-between">
                <span className="eyebrow">Subtotal</span>
                <span className="display text-3xl" aria-live="polite">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="mt-1 text-xs text-taupe">
                Shipping and taxes would be calculated at checkout. This is a demo store.
              </p>
              <Link
                href="/checkout"
                onClick={close}
                className="btn btn-solid mt-5 w-full"
              >
                Continue to checkout
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
