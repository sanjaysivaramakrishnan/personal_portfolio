"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, site, socials } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";
import { CommandPaletteTrigger } from "./palette-trigger";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 no-print">
      <div
        className={`border-b transition-colors duration-300 ${
          scrolled || menuOpen
            ? "border-line/[0.1] bg-bg/85 backdrop-blur-xl"
            : "border-transparent bg-bg/40 backdrop-blur-sm"
        }`}
      >
        <div className="shell flex h-16 items-center justify-between gap-4">
          <Link href="/" className="group flex items-center gap-3">
            <span className="relative grid h-8 w-8 place-items-center rounded-md border border-line/[0.16] bg-elevated font-mono text-[0.6875rem] tracking-tight text-ink transition-colors group-hover:border-accent/50">
              {site.initials}
              <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-[0.8125rem] font-medium tracking-tight text-ink">
                {site.name}
              </span>
              <span className="mt-1 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-faint">
                {site.role}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Main">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3.5 py-2 font-mono text-[0.625rem] uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "bg-elevated text-ink"
                      : "text-muted hover:bg-elevated/70 hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <CommandPaletteTrigger />
            <ThemeToggle />
            <Link href="/resume" className="btn btn-ghost hidden h-9 py-0 lg:inline-flex">
              Hire me
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line/[0.14] text-muted transition-colors hover:text-ink md:hidden"
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                {menuOpen ? (
                  <path d="m3.5 3.5 9 9m0-9-9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                ) : (
                  <path d="M2.5 5h11M2.5 11h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-b border-line/[0.1] bg-bg md:hidden"
          >
            <div className="shell py-5">
              <nav className="flex flex-col" aria-label="Mobile">
                {nav.map((item, i) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between border-b border-line/[0.08] py-3.5 font-display text-xl text-ink"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-2xs text-faint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </Link>
                ))}
              </nav>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-2xs uppercase tracking-[0.14em] text-muted hover:text-accent"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
              <a
                href={`mailto:${site.email}`}
                className="mt-5 inline-block font-mono text-xs text-accent"
              >
                {site.email}
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}