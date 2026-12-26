"use client";

import { HeartIcon } from "@/components/ui/Icons";
import { useShop } from "./ShopProvider";

export function WishlistButton({
  productId,
  name,
  className = "",
  withLabel = false,
}: {
  productId: string;
  name: string;
  className?: string;
  withLabel?: boolean;
}) {
  const { isWished, toggleWishlist, hydrated } = useShop();
  const wished = hydrated && isWished(productId);
  return (
    <button
      type="button"
      onClick={() => toggleWishlist(productId)}
      aria-pressed={wished}
      aria-label={wished ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
      className={`flex items-center justify-center gap-2 transition-[transform,color] duration-300 ease-luxe hover:scale-110 ${
        withLabel ? "min-h-12 px-4" : "size-11"
      } ${wished ? "text-rose-deep" : "text-espresso"} ${className}`}
    >
      <HeartIcon filled={wished} />
      {withLabel && (
        <span className="text-xs font-semibold uppercase tracking-[0.18em]">
          {wished ? "Saved" : "Save"}
        </span>
      )}
    </button>
  );
}
