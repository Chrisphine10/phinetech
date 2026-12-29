"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandMark } from "@/components/brand-mark";
import { ThemeToggle } from "@/components/theme-toggle";
import { ShopBadge } from "@/components/shop-badge";
import { useOnStem } from "@/components/site-link";
import { nav as mainNav } from "@/lib/site";
import { mainUrl } from "@/lib/urls";

const stemNav = [
  { href: "/#kits", label: "Kits and robots" },
  { href: "/#communities", label: "Smart communities" },
  { href: "/#climate", label: "Weather and climate" },
  { href: "/#space", label: "Space" },
  { href: "/#parts", label: "Sensors and parts" },
  { href: mainUrl, label: "Main site" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const onStem = useOnStem();
  const nav = onStem ? stemNav : mainNav;
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5">
        <Link
          href="/"
          aria-label={onStem ? "PhineTech STEM — home" : "PhineTech — home"}
          className="flex shrink-0 items-center gap-2.5 rounded-[3px] text-foreground"
          onClick={() => setOpen(false)}
        >
          <BrandMark height={30} stem={onStem} />
          {onStem && <span className="hud-chip border-tertiary! text-tertiary!">STEM</span>}
        </Link>

        {/* desktop nav */}
        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-[3px] px-2.5 py-1.5 text-sm transition-colors hover:bg-surface-hover ${
                isActive(item.href)
                  ? "font-medium text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <ShopBadge base={onStem ? "" : "/shop"} />
          <ThemeToggle />

          <Link
            href={onStem ? `${mainUrl}/contact` : "/contact"}
            className="hidden rounded-[3px] bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover sm:inline-block"
          >
            Talk to us
          </Link>

          {/* mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-8 place-items-center rounded-[3px] text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* mobile nav */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-line bg-background px-5 py-2 lg:hidden"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`block rounded-[3px] px-2 py-2.5 text-sm transition-colors hover:bg-surface-hover ${
                isActive(item.href)
                  ? "font-medium text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
