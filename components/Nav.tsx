"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-foreground/10 bg-paper/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="font-display text-lg font-semibold tracking-tight text-foreground">
          {site.brand}
          <span className="ml-1 text-accent">·</span>
        </a>
        <ul className="hidden items-center gap-8 text-sm text-ink-soft md:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="transition-colors hover:text-accent-deep"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={site.hero.ctaPrimary.href}
          className="rounded-full bg-accent-deep px-5 py-2 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5"
        >
          {site.hero.ctaPrimary.label}
        </a>
      </nav>
    </header>
  );
}
