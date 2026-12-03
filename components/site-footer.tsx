import Link from "next/link";
import { nav, site, socials } from "@/lib/site";
import { CommandPaletteTrigger } from "./palette-trigger";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line/[0.1] no-print">
      <div className="shell py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="relative grid h-8 w-8 place-items-center rounded-md border border-line/[0.16] bg-elevated font-mono text-[0.6875rem] text-ink">
                {site.initials}
                <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              </span>
              <span className="font-display text-sm text-ink">{site.name}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {site.tagline}
            </p>
            <p className="mt-4 font-mono text-2xs uppercase tracking-[0.14em] text-faint">
              {site.location} · {site.timezone}
            </p>
          </div>

          <div>
            <p className="label">Site</p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/work" className="text-sm text-muted transition-colors hover:text-ink">
                  All projects
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="label">Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                  >
                    {s.label}
                    <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      <path d="M5 11 11 5M5.5 5H11v5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-faint">
            © {new Date().getFullYear()} {site.name} · Built with Next.js
          </p>
          <div className="flex items-center gap-4">
            <CommandPaletteTrigger className="h-8" />
            <a
              href={`mailto:${site.email}`}
              className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-faint transition-colors hover:text-accent"
            >
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}