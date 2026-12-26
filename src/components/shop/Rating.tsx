import { StarIcon } from "@/components/ui/Icons";

/** Rating display. All ratings on this site are demo data; callers should label them when space allows. */
export function Rating({ value, count }: { value: number; count: number }) {
  return (
    <div
      className="flex items-center gap-1.5 text-xs text-taupe"
      role="img"
      aria-label={`Sample rating ${value} out of 5 from ${count} demo reviews`}
    >
      <span className="flex text-gold" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            style={{ opacity: value >= i + 0.75 ? 1 : value >= i + 0.25 ? 0.55 : 0.2 }}
          >
            <StarIcon />
          </span>
        ))}
      </span>
      <span aria-hidden className="tabular-nums">
        {value.toFixed(1)} <span className="opacity-70">({count})</span>
      </span>
    </div>
  );
}
