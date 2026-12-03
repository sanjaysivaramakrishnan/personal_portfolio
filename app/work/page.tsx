import Link from "next/link";
import type { Metadata } from "next";
import { extras, projects } from "@/lib/projects";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies in LLM inference infrastructure, GPT-2 pretraining, multi-agent systems, computer vision, and retrieval.",
};

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function WorkPage() {
  return (
    <div className="shell">
      <header className="border-b border-line/[0.08] pb-12 pt-16 sm:pt-20">
        <div className="flex items-center gap-3">
          <span className="label text-accent">Index</span>
          <span className="h-px w-8 bg-accent/40" aria-hidden="true" />
          <span className="label">{String(projects.length).padStart(2, "0")} documented systems</span>
        </div>
        <h1 className="mt-5 font-display text-[clamp(2.4rem,6vw,3.8rem)] font-semibold leading-[1] tracking-[-0.035em] text-ink">
          Work
        </h1>
        <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-muted">
          Every entry below is a case study, not a thumbnail. Each one covers the
          constraint I was working against, the decisions that shaped the build, what
          actually shipped, and what I have not measured yet.
        </p>
      </header>

      <section className="py-4" aria-label="Case studies">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={Math.min(i * 0.04, 0.2)}>
            <Link
              href={`/work/${project.slug}`}
              className="group grid grid-cols-1 gap-4 border-b border-line/[0.08] py-8 transition-colors hover:bg-elevated/40 sm:grid-cols-[3rem_1fr_auto] sm:gap-6 sm:px-2"
            >
              <span className="font-mono text-2xs tracking-[0.16em] text-faint">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="label text-accent">{project.kicker}</span>
                  <span className="h-2.5 w-px bg-line/20" aria-hidden="true" />
                  <span className="font-mono text-2xs uppercase tracking-[0.13em] text-faint">
                    {project.year}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-accent sm:text-[1.75rem]">
                  {project.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                  {project.oneLiner}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded border border-line/[0.1] px-1.5 py-0.5 font-mono text-[0.625rem] text-faint"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:justify-between sm:self-stretch">
                <div className="flex gap-4 sm:flex-col sm:items-end sm:gap-1">
                  {project.stats.slice(0, 2).map((s) => (
                    <div key={s.label} className="text-right">
                      <p className="font-display text-sm text-ink">{s.value}</p>
                      <p className="font-mono text-[0.5938rem] uppercase tracking-[0.1em] text-faint">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line/[0.14] text-muted transition-colors group-hover:border-accent/50 group-hover:text-accent">
                  <Arrow />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </section>

      <section className="py-16">
        <div className="flex items-center gap-3">
          <span className="label text-accent">Extra</span>
          <span className="h-px w-8 bg-accent/40" aria-hidden="true" />
          <span className="label">Experiments &amp; smaller builds</span>
        </div>

        <div className="mt-8 grid gap-px bg-line/[0.08] sm:grid-cols-3">
          {extras.map((project) => (
            <a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col bg-bg p-6 transition-colors hover:bg-elevated/50"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.5938rem] uppercase tracking-[0.13em] text-faint">
                  {project.year}
                </span>
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent">
                  <path d="M5 11 11 5M5.5 5H11v5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="mt-5 font-display text-base text-ink">{project.title}</h3>
              <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">
                {project.description}
              </p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                {project.tags.map((tag) => (
                  <li key={tag} className="font-mono text-[0.5938rem] uppercase tracking-[0.1em] text-faint">
                    {tag}
                  </li>
                ))}
              </ul>
            </a>
          ))}
        </div>

        <p className="mt-8 font-mono text-2xs uppercase tracking-[0.12em] text-faint">
          More on{" "}
          <a
            href="https://github.com/sanjaysivaramakrishnan"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
          >
            GitHub
          </a>
        </p>
      </section>
    </div>
  );
}