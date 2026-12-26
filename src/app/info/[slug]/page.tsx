import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Params = Promise<{ slug: string }>;

const pages: Record<string, { title: string; intro: string; sections: { h: string; p: string }[] }> = {
  contact: {
    title: "Contact",
    intro: "Velora Beauty is a fictional demonstration brand, so there is no live support team.",
    sections: [
      {
        h: "No business details are published",
        p: "We have intentionally not invented a physical address, phone number or support email. If this project becomes a real store, verified contact details will replace this notice.",
      },
    ],
  },
  "shipping-returns": {
    title: "Shipping & Returns",
    intro: "Sample policy for demonstration purposes only.",
    sections: [
      {
        h: "Shipping",
        p: "This demo store doesn’t ship products. A real store would list carriers, delivery times and costs here.",
      },
      {
        h: "Returns",
        p: "No purchases are made on this site, so there is nothing to return. A real store would explain eligibility, timeframes and the refund process here.",
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    intro: "Sample privacy information for the demonstration.",
    sections: [
      {
        h: "What stays in your browser",
        p: "Your bag and wishlist are saved in your browser’s local storage so they survive a refresh. They are not sent to a server.",
      },
      {
        h: "Newsletter",
        p: "If a newsletter service has been connected by the site owner, the email address you submit is forwarded to it. If not, the form tells you your address was not saved.",
      },
      {
        h: "Placeholder",
        p: "This is not a legal document. A real store must publish a policy reviewed against the laws that apply to it.",
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    intro: "Sample terms for the demonstration.",
    sections: [
      {
        h: "Demonstration only",
        p: "Velora Beauty is a fictional brand. Products, prices, ratings and reviews are sample content. No orders are fulfilled and no payments are taken.",
      },
      {
        h: "Photography",
        p: "Photographs are sourced from Unsplash and Pexels under their free licenses and are used for illustration.",
      },
      {
        h: "Placeholder",
        p: "This is not a legal document. A real store must publish terms reviewed by a qualified professional.",
      },
    ],
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug];
  return page ? { title: page.title, description: page.intro } : {};
}

export default async function InfoPage({ params }: { params: Params }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();

  return (
    <div className="pb-[var(--section-y)] pt-32 md:pt-40">
      <div className="wrap max-w-3xl">
        <p className="eyebrow mb-4">Customer care</p>
        <h1 className="display h-lg">{page.title}</h1>
        <p className="lede mt-6">{page.intro}</p>
        <div className="mt-12 space-y-10">
          {page.sections.map((s) => (
            <section key={s.h} className="border-t border-line pt-6">
              <h2 className="display h-sm">{s.h}</h2>
              <p className="mt-3 text-cocoa">{s.p}</p>
            </section>
          ))}
        </div>
        <Link href="/shop" className="btn btn-ghost mt-14">Back to shop</Link>
      </div>
    </div>
  );
}
