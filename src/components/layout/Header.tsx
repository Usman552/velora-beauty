"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useShop } from "@/components/shop/ShopProvider";
import { useModal } from "@/components/ui/useModal";
import {
  BagIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from "@/components/ui/Icons";
import { Logo } from "./Logo";

export const NAV_LINKS = [
  { href: "/shop", label: "Shop All" },
  { href: "/shop?collection=skincare", label: "Skincare" },
  { href: "/shop?collection=makeup", label: "Makeup" },
  { href: "/shop?bestsellers=1", label: "Bestsellers" },
  { href: "/story", label: "Our Story" },
];

export function Header() {
  const pathname = usePathname();
  const { itemCount, hydrated, setCartOpen, setSearchOpen } = useShop();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useModal(menuOpen, closeMenu, menuRef);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation (derived from the pathname change).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";
  const solid = scrolled || !isHome;
  // Over the full-bleed dark hero the bar is light; once solid it returns to dark-on-ivory.
  const overHero = isHome && !scrolled && !menuOpen;

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-20 bg-espresso px-4 py-3 text-xs font-semibold uppercase tracking-widest text-ivory focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,height,color] duration-500 ease-luxe ${
          overHero ? "text-ivory" : "text-espresso"
        } ${
          solid
            ? "bg-ivory/95 shadow-[0_1px_0_var(--color-line)] backdrop-blur-sm"
            : "bg-transparent"
        }`}
      >
        <div
          className={`on-dark overflow-hidden bg-espresso text-ivory transition-[max-height] duration-500 ease-luxe ${
            scrolled ? "max-h-0" : "max-h-10"
          }`}
        >
          <p className="flex h-10 items-center justify-center gap-3 px-4 text-center text-[0.6rem] font-semibold uppercase tracking-[0.2em] sm:text-[0.66rem] sm:tracking-[0.22em]">
            <span aria-hidden className="text-sand">✦</span>
            Demo store · sample content<span className="hidden sm:inline"> · no orders processed</span>
            <span aria-hidden className="hidden text-sand sm:inline">✦</span>
          </p>
        </div>
        <div
          className={`wrap grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-500 ease-luxe ${
            scrolled ? "h-16" : "h-[4.5rem] md:h-20"
          }`}
        >
          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-8">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="link-line link-line-in text-[0.72rem] font-semibold uppercase tracking-[0.18em]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            className="-ml-2 flex size-11 items-center justify-center xl:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon />
          </button>

          <Logo light={overHero} />

          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <button
              type="button"
              className="flex size-11 items-center justify-center transition-opacity hover:opacity-60"
              aria-label="Search products"
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon />
            </button>
            <Link
              href="/account"
              className="hidden size-11 items-center justify-center transition-opacity hover:opacity-60 sm:flex"
              aria-label="Account"
            >
              <UserIcon />
            </Link>
            <button
              type="button"
              className={`relative -mr-2 flex h-11 min-w-11 items-center justify-center gap-2 transition-colors lg:ml-2 lg:mr-0 lg:border lg:border-current lg:px-4 ${
                overHero ? "hover:bg-ivory hover:text-espresso" : "hover:bg-espresso hover:text-ivory"
              }`}
              aria-label={`Shopping bag, ${hydrated ? itemCount : 0} items`}
              onClick={() => setCartOpen(true)}
            >
              <BagIcon />
              <span className="hidden text-[0.72rem] font-semibold uppercase tracking-[0.18em] lg:inline">
                Bag{hydrated && itemCount > 0 ? ` (${itemCount})` : ""}
              </span>
              {hydrated && itemCount > 0 && (
                <span
                  aria-hidden
                  className={`absolute right-0.5 top-1 flex size-[1.15rem] items-center justify-center rounded-full text-[0.62rem] font-semibold lg:hidden ${overHero ? "bg-ivory text-espresso" : "bg-espresso text-ivory"}`}
                >
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[60] flex flex-col bg-ivory transition-[opacity,visibility,transform] duration-500 ease-luxe xl:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <div className="wrap flex h-[4.5rem] items-center justify-between">
          <Logo />
          <button
            type="button"
            className="-mr-2 flex size-11 items-center justify-center"
            aria-label="Close menu"
            onClick={closeMenu}
          >
            <CloseIcon />
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-center pb-16">
          <ul>
            {NAV_LINKS.map((l, i) => (
              <li
                key={l.href}
                className="border-b border-line"
                style={{
                  transitionDelay: menuOpen ? `${120 + i * 60}ms` : "0ms",
                }}
              >
                <Link
                  href={l.href}
                  onClick={closeMenu}
                  className={`display h-md flex items-center justify-between py-5 transition-[opacity,transform] duration-700 ease-luxe ${
                    menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  }`}
                  style={{ transitionDelay: menuOpen ? `${120 + i * 60}ms` : "0ms" }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex gap-8 text-[0.72rem] font-semibold uppercase tracking-[0.18em]">
            <Link href="/account" onClick={closeMenu} className="link-line">
              Account
            </Link>
            <Link href="/info/shipping-returns" onClick={closeMenu} className="link-line">
              Shipping &amp; Returns
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
