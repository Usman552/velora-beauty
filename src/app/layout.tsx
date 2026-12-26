import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { ShopProvider } from "@/components/shop/ShopProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { SearchOverlay } from "@/components/shop/SearchOverlay";
import { BackToTop } from "@/components/layout/BackToTop";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Velora Beauty — Your Skin. Your Ritual. Your Glow.",
    template: "%s — Velora Beauty",
  },
  description:
    "Thoughtfully curated skincare and makeup essentials for your everyday ritual. A fictional luxury beauty brand created as a portfolio demonstration.",
  openGraph: {
    title: "Velora Beauty",
    description: "Thoughtfully curated beauty essentials for your everyday ritual.",
    type: "website",
    images: [{ url: "/images/portrait-beige.jpg", width: 2000, height: 1333 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f3ea",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <ShopProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
          <SearchOverlay />
          <BackToTop />
        </ShopProvider>
      </body>
    </html>
  );
}
