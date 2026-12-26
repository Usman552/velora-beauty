import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface Props {
  eyebrow: string;
  title: ReactNode;
  action?: { href: string; label: string };
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  action,
  align = "left",
  className = "",
}: Props) {
  return (
    <div
      className={`flex flex-col gap-6 ${
        align === "center"
          ? "items-center text-center"
          : "md:flex-row md:items-end md:justify-between"
      } ${className}`}
    >
      <Reveal>
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 className="display h-lg text-balance">{title}</h2>
      </Reveal>
      {action && (
        <Reveal delay={120}>
          <Link
            href={action.href}
            className="link-line text-[0.72rem] font-semibold uppercase tracking-[0.18em]"
          >
            {action.label}
          </Link>
        </Reveal>
      )}
    </div>
  );
}
