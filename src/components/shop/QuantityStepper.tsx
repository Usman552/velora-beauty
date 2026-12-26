"use client";

import { MinusIcon, PlusIcon } from "@/components/ui/Icons";
import { MAX_QTY } from "./ShopProvider";

interface Props {
  value: number;
  onChange: (next: number) => void;
  label: string;
  compact?: boolean;
  min?: number;
}

export function QuantityStepper({
  value,
  onChange,
  label,
  compact = false,
  min = 0,
}: Props) {
  const size = compact ? "size-9" : "size-12";
  return (
    <div
      role="group"
      aria-label={`Quantity for ${label}`}
      className="inline-flex items-center border border-line"
    >
      <button
        type="button"
        aria-label={`Decrease quantity of ${label}`}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className={`${size} flex items-center justify-center transition-colors hover:bg-linen disabled:opacity-35 disabled:hover:bg-transparent`}
      >
        <MinusIcon />
      </button>
      <span
        aria-live="polite"
        className={`text-center text-sm font-medium tabular-nums ${compact ? "w-8" : "w-10"}`}
      >
        {value}
      </span>
      <button
        type="button"
        aria-label={`Increase quantity of ${label}`}
        disabled={value >= MAX_QTY}
        onClick={() => onChange(value + 1)}
        className={`${size} flex items-center justify-center transition-colors hover:bg-linen disabled:opacity-35 disabled:hover:bg-transparent`}
      >
        <PlusIcon />
      </button>
    </div>
  );
}
