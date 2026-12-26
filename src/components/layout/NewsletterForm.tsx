"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowIcon } from "@/components/ui/Icons";

type Status =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "success" }
  | { kind: "error"; message: string };

/** Optional form-handling endpoint (an email service or webhook). Without it nothing is submitted. */
const ENDPOINT = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NewsletterForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const invalid = status.kind === "error";

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status.kind === "loading") return;
    if (!EMAIL_RE.test(email.trim())) {
      setStatus({ kind: "error", message: "Please enter a valid email address." });
      return;
    }
    if (!ENDPOINT) {
      // Static hosting has no server of its own: be honest instead of pretending the address was saved.
      setStatus({
        kind: "error",
        message: "Newsletter signup isn’t connected in this demo, so your email was not saved.",
      });
      return;
    }
    setStatus({ kind: "loading" });
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source: "velora-beauty-site" }),
      });
      if (res.ok) {
        setStatus({ kind: "success" });
        setEmail("");
        return;
      }
      setStatus({
        kind: "error",
        message: "We couldn’t subscribe you just now. Please try again shortly.",
      });
    } catch {
      setStatus({
        kind: "error",
        message: "Network error. Please check your connection and try again.",
      });
    }
  }

  const dark = tone === "dark";
  return (
    <form onSubmit={onSubmit} noValidate>
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <div
        className={`flex border-b ${dark ? "border-ivory/50 focus-within:border-ivory" : "border-espresso/40 focus-within:border-espresso"} transition-colors`}
      >
        <input
          id={id}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          aria-invalid={invalid}
          aria-describedby={`${id}-msg`}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status.kind === "error") setStatus({ kind: "idle" });
          }}
          className={`min-h-14 min-w-0 flex-1 bg-transparent text-base outline-none ${dark ? "placeholder:text-ivory/60" : "placeholder:text-taupe"}`}
        />
        <button
          type="submit"
          disabled={status.kind === "loading"}
          className="flex min-h-14 items-center gap-2 pl-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition-opacity hover:opacity-70 disabled:opacity-50"
        >
          {status.kind === "loading" ? "Subscribing…" : "Subscribe"}
          <ArrowIcon />
        </button>
      </div>
      <p
        id={`${id}-msg`}
        role={status.kind === "error" ? "alert" : "status"}
        className={`mt-3 min-h-6 text-sm ${status.kind === "error" ? (dark ? "text-blush" : "text-rose-deep") : ""}`}
      >
        {status.kind === "success" && "Thank you — you’re subscribed."}
        {status.kind === "error" && status.message}
      </p>
    </form>
  );
}
