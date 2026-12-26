import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Velora Beauty, home"
      className={`flex flex-col items-center leading-none ${light ? "text-ivory" : "text-espresso"}`}
    >
      <span className="font-serif text-[1.65rem] font-medium tracking-[0.34em] pl-[0.34em] md:text-[1.9rem]">
        VELORA
      </span>
      <span className="mt-1 text-[0.5rem] font-semibold tracking-[0.5em] pl-[0.5em]">
        BEAUTY
      </span>
    </Link>
  );
}
