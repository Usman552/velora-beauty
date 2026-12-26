import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopView } from "@/components/shop/ShopView";

export const metadata: Metadata = {
  title: "Shop All",
  description: "Browse skincare and makeup essentials from Velora Beauty.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="pb-[var(--section-y)] pt-32 md:pt-40">
          <div className="wrap">
            <p className="eyebrow mb-4">The collection</p>
            <h1 className="display h-lg">Shop All</h1>
            <div className="skeleton mt-12 h-96" aria-busy="true" />
          </div>
        </div>
      }
    >
      <ShopView />
    </Suspense>
  );
}
