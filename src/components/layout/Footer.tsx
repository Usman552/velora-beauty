import Link from "next/link";
import { Logo } from "./Logo";
import { NewsletterForm } from "./NewsletterForm";
import { InstagramIcon, PinterestIcon, TikTokIcon } from "@/components/ui/Icons";

const shop = [
  { href: "/shop", label: "Shop All" },
  { href: "/shop?collection=skincare", label: "Skincare" },
  { href: "/shop?collection=serums-treatments", label: "Serums & Treatments" },
  { href: "/shop?collection=moisturizers-cleansers", label: "Moisturizers & Cleansers" },
  { href: "/shop?collection=makeup", label: "Makeup Essentials" },
];
const support = [
  { href: "/info/contact", label: "Contact" },
  { href: "/info/shipping-returns", label: "Shipping & Returns" },
  { href: "/info/privacy", label: "Privacy Policy" },
  { href: "/info/terms", label: "Terms & Conditions" },
  { href: "/account", label: "Account & Wishlist" },
];

export function Footer() {
  return (
    <footer className="on-dark bg-espresso text-ivory">
      <div className="wrap py-16 md:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/75">
              Thoughtfully curated beauty essentials for your everyday ritual.
            </p>
            <ul className="mt-8 flex gap-5">
              {[
                { label: "Instagram", href: "https://www.instagram.com/", Icon: InstagramIcon },
                { label: "Pinterest", href: "https://www.pinterest.com/", Icon: PinterestIcon },
                { label: "TikTok", href: "https://www.tiktok.com/", Icon: TikTokIcon },
              ].map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (demo link to the platform home page)`}
                    className="flex size-11 items-center justify-center border border-ivory/25 transition-colors hover:bg-ivory hover:text-espresso"
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Shop">
            <h2 className="eyebrow !text-ivory/60">Shop</h2>
            <ul className="mt-6 space-y-3 text-sm">
              {shop.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-line link-line-in text-ivory/90">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Customer support">
            <h2 className="eyebrow !text-ivory/60">Support</h2>
            <ul className="mt-6 space-y-3 text-sm">
              {support.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-line link-line-in text-ivory/90">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div id="footer-newsletter">
            <h2 className="eyebrow !text-ivory/60">Newsletter</h2>
            <p className="mt-6 max-w-sm text-sm text-ivory/75">
              Rituals, new arrivals and private previews, sent occasionally.
            </p>
            <div className="mt-4">
              <NewsletterForm tone="dark" />
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/15 pt-8 text-xs text-ivory/60 md:flex-row md:items-start md:justify-between">
          <p>© {new Date().getFullYear()} Velora Beauty. All rights reserved.</p>
          <p className="max-w-xl md:text-right">
            Velora Beauty is a fictional brand created for a portfolio demonstration. Products,
            prices, ratings and reviews are sample content; no orders are fulfilled and no
            payments are taken. Contact details are intentionally not provided. Photography via{" "}
            <a
              href="https://unsplash.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-ivory"
            >
              Unsplash
            </a>{" "}
            and{" "}
            <a
              href="https://www.pexels.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-ivory"
            >
              Pexels
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
