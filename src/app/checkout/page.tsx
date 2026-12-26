"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useShop } from "@/components/shop/ShopProvider";
import { QuantityStepper } from "@/components/shop/QuantityStepper";
import { formatPrice, getProductById, variantPrice } from "@/lib/products";

interface Fields {
  email: string;
  name: string;
  address: string;
  city: string;
  postal: string;
}
const empty: Fields = { email: "", name: "", address: "", city: "", postal: "" };

const labels: Record<keyof Fields, string> = {
  email: "Email",
  name: "Full name",
  address: "Address",
  city: "City",
  postal: "Postal code",
};
const autocomplete: Record<keyof Fields, string> = {
  email: "email",
  name: "name",
  address: "street-address",
  city: "address-level2",
  postal: "postal-code",
};

function validate(f: Fields): Partial<Record<keyof Fields, string>> {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Enter a valid email address.";
  if (f.name.trim().length < 2) e.name = "Enter your full name.";
  if (f.address.trim().length < 4) e.address = "Enter your street address.";
  if (f.city.trim().length < 2) e.city = "Enter your city.";
  if (f.postal.trim().length < 3) e.postal = "Enter your postal code.";
  return e;
}

export default function CheckoutPage() {
  const { lines, hydrated, subtotal, itemCount, setQuantity, removeFromCart, clearCart } = useShop();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [reviewed, setReviewed] = useState<{ total: number; count: number; email: string } | null>(null);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      const first = Object.keys(errs)[0];
      document.getElementById(`co-${first}`)?.focus();
      return;
    }
    // Demo only: no order is created and nothing leaves the browser.
    setReviewed({ total: subtotal, count: itemCount, email: fields.email.trim() });
    clearCart();
    setFields(empty);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (reviewed) {
    return (
      <div className="wrap pb-[var(--section-y)] pt-36 md:pt-44">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4">Demo checkout complete</p>
          <h1 className="display h-lg text-balance">No order was placed.</h1>
          <p className="lede mx-auto mt-6">
            Velora Beauty is a portfolio demonstration. Your {reviewed.count}{" "}
            {reviewed.count === 1 ? "item" : "items"} ({formatPrice(reviewed.total)}) walked through
            the checkout flow, but no payment was taken, no order was created, and the details you
            entered were not stored or sent anywhere.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/shop" className="btn btn-solid">Continue browsing</Link>
            <Link href="/" className="btn btn-ghost">Return home</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-[var(--section-y)] pt-32 md:pt-40">
      <div className="wrap">
        <p className="eyebrow mb-4">Checkout</p>
        <h1 className="display h-lg">Review your order</h1>

        <div
          role="note"
          className="mt-8 border border-sand bg-linen p-4 text-sm text-cocoa md:p-5"
        >
          <strong className="font-semibold">Demo checkout.</strong> This store doesn’t process
          payments or create orders, so no card details are requested. Submitting this form shows the
          flow only.
        </div>

        {!hydrated ? (
          <div className="mt-12 grid gap-10 lg:grid-cols-2" aria-busy="true">
            <div className="skeleton h-96" />
            <div className="skeleton h-96" />
          </div>
        ) : lines.length === 0 ? (
          <div className="mt-20 flex flex-col items-center text-center">
            <p className="display h-md">Your bag is empty</p>
            <p className="mt-3 text-taupe">Add a few essentials to see them here.</p>
            <Link href="/shop" className="btn btn-solid mt-8">Explore the collection</Link>
          </div>
        ) : (
          <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
            <form onSubmit={onSubmit} noValidate aria-label="Delivery details">
              <h2 className="display h-sm mb-6">Delivery details</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                {(Object.keys(labels) as (keyof Fields)[]).map((key) => (
                  <div
                    key={key}
                    className={key === "email" || key === "address" ? "sm:col-span-2" : ""}
                  >
                    <label htmlFor={`co-${key}`} className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em]">
                      {labels[key]}
                    </label>
                    <input
                      id={`co-${key}`}
                      name={key}
                      type={key === "email" ? "email" : "text"}
                      autoComplete={autocomplete[key]}
                      value={fields[key]}
                      onChange={(e) => setFields({ ...fields, [key]: e.target.value })}
                      aria-invalid={!!errors[key]}
                      aria-describedby={errors[key] ? `co-${key}-err` : undefined}
                      className="field"
                    />
                    {errors[key] && (
                      <p id={`co-${key}-err`} className="mt-2 text-sm text-rose-deep">
                        {errors[key]}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <button type="submit" className="btn btn-solid mt-8 w-full sm:w-auto">
                Complete demo checkout
              </button>
            </form>

            <aside aria-label="Order summary" className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="display h-sm mb-6">Order summary</h2>
              <ul className="divide-y divide-line border-y border-line">
                {lines.map((line) => {
                  const p = getProductById(line.productId);
                  if (!p) return null;
                  const v = p.variants.find((x) => x.id === line.variantId);
                  return (
                    <li key={`${line.productId}-${line.variantId}`} className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-4 py-5">
                      <div className="relative aspect-[4/5] overflow-hidden bg-linen">
                        <Image src={p.image} alt={p.imageAlt} fill sizes="72px" className="object-cover" />
                      </div>
                      <div>
                        <p className="display text-lg leading-tight">{p.name}</p>
                        {v && <p className="text-xs text-taupe">{p.variantLabel}: {v.label}</p>}
                        <div className="mt-2 flex items-center gap-4">
                          <QuantityStepper
                            compact
                            value={line.quantity}
                            label={p.name}
                            onChange={(q) => setQuantity(line.productId, line.variantId, q)}
                          />
                          <button
                            type="button"
                            onClick={() => removeFromCart(line.productId, line.variantId)}
                            className="link-line link-line-in text-xs text-taupe"
                            aria-label={`Remove ${p.name}`}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      <p className="text-sm font-medium tabular-nums">
                        {formatPrice(variantPrice(p, line.variantId) * line.quantity)}
                      </p>
                    </li>
                  );
                })}
              </ul>
              <dl className="mt-6 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt>Subtotal</dt>
                  <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between text-taupe">
                  <dt>Shipping</dt>
                  <dd>Not applicable (demo)</dd>
                </div>
                <div className="flex justify-between border-t border-line pt-4 text-base font-semibold">
                  <dt>Total</dt>
                  <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
                </div>
              </dl>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
