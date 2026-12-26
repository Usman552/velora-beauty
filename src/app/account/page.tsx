"use client";

import Link from "next/link";
import { ProductCard } from "@/components/shop/ProductCard";
import { useShop } from "@/components/shop/ShopProvider";
import { getProductById, type Product } from "@/lib/products";

export default function AccountPage() {
  const { wishlist, hydrated } = useShop();
  const saved = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is Product => !!p);

  return (
    <div className="pb-[var(--section-y)] pt-32 md:pt-40">
      <div className="wrap">
        <p className="eyebrow mb-4">Account</p>
        <h1 className="display h-lg">Your wishlist</h1>
        <p className="lede mt-5">
          Accounts aren’t available in this demo, so there’s nothing to sign in to. Your saved
          favourites and bag are kept privately in this browser only.
        </p>

        {!hydrated ? (
          <div className="skeleton mt-12 h-72" aria-busy="true" />
        ) : saved.length === 0 ? (
          <div className="mt-16 border border-line p-10 text-center">
            <p className="display h-sm">No favourites yet</p>
            <p className="mt-2 text-taupe">Tap the heart on any product to save it here.</p>
            <Link href="/shop" className="btn btn-solid mt-6">Browse the collection</Link>
          </div>
        ) : (
          <ul className="mt-12 grid grid-cols-1 gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {saved.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
