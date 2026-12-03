import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects";
import { CaseStudyRail } from "@/components/case-study-rail";
import { Flow } from "@/components/flow";
import { VideoEmbed } from "@/components/video-embed";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Not found" };
  return {
    title: project.title,
    description: project.oneLiner,
    openGraph: {
      title: `${project.title} — case study`,
      description: project.oneLiner,
      type: "article",
    },
  };
}

function Block({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-line/[0.08] py-12">
      <div className="mb-7 flex items-center gap-3">
        <span className="font-mono text-[0.625rem] tracking-[0.16em] text-accent">{index}</span>
        <h2 className="label">{title}</h2>
        <span className="h-px flex-1 bg-line/[0.08]" aria-hidden="true" />
      </div>
      {children}
    </section>
  );
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="shell">
      <div className="pt-8">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 font-mono text-2xs uppercase tracking-[0.14em] text-faint transition-colors hover:text-ink"
        >
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M13 8H4M7.5 4.5 4 8l3.5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          All work
        </Link>
      </div>

      <header className="border-b border-line/[0.08] pb-12 pt-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="label text-accent">{project.kicker}</span>
          <span className="h-2.5 w-px bg-line/20" aria-hidden="true" />
          <span className="font-mono text-2xs uppercase tracking-[0.13em] text-faint">
            {project.year}
          </span>
          <span className="h-2.5 w-px bg-line/20" aria-hidden="true" />
          <span className="font-mono text-2xs uppercase tracking-[0.13em] text-faint">
            {project.role}
          </span>
        </div>

        <h1 className="mt-5 font-display text-[clamp(2.2rem,5.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
          {project.title}
        </h1>

        <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-muted">
          {project.oneLiner}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              className="btn btn-ghost h-10"
            >
              {link.label}
              <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M5 11 11 5M5.5 5H11v5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          ))}
          {project.links.some((l) => l.note) ? (
            <span className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-faint">
              {project.links.find((l) => l.note)?.note}
            </span>
          ) : null}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line/[0.08] bg-line/[0.08] sm:grid-cols-3">
          {project.stats.map((stat) => (
            <div key={stat.label} className="bg-bg px-5 py-4">
              <p className="font-display text-lg font-medium tracking-tight text-ink">
                {stat.value}
              </p>
              <p className="mt-0.5 font-mono text-[0.5938rem] uppercase tracking-[0.12em] text-faint">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </header>

      <div className="flex gap-16 pb-8 pt-12">
        <CaseStudyRail />

        <article className="min-w-0 flex-1">
          {/* overview */}
          <section id="overview" className="scroll-mt-28 pb-12">
            <div className="rounded-xl border border-line/[0.1] bg-surface p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span className="label text-ink">TL;DR</span>
              </div>
              <ul className="mt-5 space-y-4">
                {project.tldr.map((point) => (
                  <li key={point} className="flex gap-3.5">
                    <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
                    <p className="text-[0.9375rem] leading-relaxed text-ink/90">{point}</p>
                  </li>
                ))}
              </ul>
            </div>

            {project.video ? <VideoEmbed video={project.video} /> : null}
          </section>

          {/* problem */}
          <Block id="problem" index="01" title="The problem">
            <div className="prose-block">
              {project.problem.map((paragraph, i) => (
                <p key={paragraph} className={i === 0 ? "!text-[1.0625rem] !text-ink/85" : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </Block>

          {/* constraints */}
          <Block id="constraints" index="02" title="Constraints">
            <div className="grid gap-px overflow-hidden rounded-lg border border-line/[0.08] bg-line/[0.08] sm:grid-cols-2">
              {project.constraints.map((c) => (
                <div key={c.title} className="bg-bg p-5">
                  <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-ink">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{c.body}</p>
                </div>
              ))}
            </div>
          </Block>

          {/* architecture */}
          <Block id="architecture" index="03" title="Architecture">
            <Flow steps={project.flow} />

            {project.specs ? (
              <dl className="mt-8 overflow-hidden rounded-lg border border-line/[0.08]">
                {project.specs.map((spec, i) => (
                  <div
                    key={spec.k}
                    className={`grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4 ${
                      i > 0 ? "border-t border-line/[0.08]" : ""
                    }`}
                  >
                    <dt className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-faint">
                      {spec.k}
                    </dt>
                    <dd className="text-[0.8125rem] text-ink">{spec.v}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </Block>

          {/* decisions */}
          <Block id="decisions" index="04" title="Decisions">
            <div className="space-y-3">
              {project.decisions.map((decision, i) => (
                <div
                  key={decision.title}
                  className="rounded-xl border border-line/[0.1] bg-surface p-5 transition-colors hover:border-line/[0.18] sm:p-6"
                >
                  <div className="flex gap-4">
                    <span className="mt-0.5 font-mono text-[0.625rem] tracking-[0.14em] text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-[0.9375rem] font-medium leading-snug text-ink">
                        {decision.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{decision.body}</p>
                      {decision.tradeoff ? (
                        <p className="mt-3.5 border-l border-accent/40 pl-3 text-[0.6875rem] leading-relaxed text-faint">
                          <span className="font-mono uppercase tracking-[0.1em] text-accent/80">
                            trade-off
                          </span>
                          <span className="mx-1.5 text-line/30">/</span>
                          {decision.tradeoff}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Block>

          {/* shipped */}
          <Block id="shipped" index="05" title="What shipped">
            <ul className="space-y-3">
              {project.shipped.map((item) => (
                <li key={item} className="flex gap-3">
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="mt-1 shrink-0 text-accent">
                    <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-sm leading-relaxed text-muted">{item}</span>
                </li>
              ))}
            </ul>

            {project.diagnostics ? (
              <div className="mt-10">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="label">
                    <span className="font-mono text-accent">{project.diagnostics.tool}</span>
                  </p>
                  <p className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-faint">
                    {project.diagnostics.summary}
                  </p>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b border-line/[0.12]">
                        {["Check", "Latency", "What it verified"].map((heading) => (
                          <th
                            key={heading}
                            scope="col"
                            className="pb-2.5 pr-4 font-mono text-[0.5938rem] font-normal uppercase tracking-[0.12em] text-faint last:pr-0"
                          >
                            {heading}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {project.diagnostics.rows.map((row) => (
                        <tr key={row.check} className="border-b border-line/[0.08] align-top">
                          <th
                            scope="row"
                            className="py-3 pr-4 text-left text-[0.8125rem] font-normal text-ink whitespace-nowrap"
                          >
                            {row.check}
                          </th>
                          <td className="py-3 pr-4 font-mono text-[0.75rem] text-accent whitespace-nowrap">
                            {row.latency}
                          </td>
                          <td className="py-3 text-[0.8125rem] leading-relaxed text-muted">
                            {row.detail}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}
          </Block>

          {/* evaluation */}
          <Block
            id="evaluation"
            index="06"
            title={project.benchmarks ? "Benchmarks & open questions" : "Evaluation plan"}
          >
            {project.benchmarks ? (
              <>
                <div className="rounded-lg border border-accent/20 bg-accent/[0.04] p-4">
                  <p className="text-[0.8125rem] leading-relaxed text-muted">
                    <span className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-accent">
                      Measured
                    </span>
                    <span className="mx-2 text-line/30">/</span>
                    {project.benchmarkNote}
                  </p>
                </div>

                <div className="mt-6 overflow-x-auto">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b border-line/[0.12]">
                        {["Metric", "Average", "Min", "Max"].map((heading) => (
                          <th
                            key={heading}
                            scope="col"
                            className="pb-2.5 pr-4 font-mono text-[0.5938rem] font-normal uppercase tracking-[0.12em] text-faint"
                          >
                            {heading}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {project.benchmarks.map((row) => (
                        <tr key={row.metric} className="border-b border-line/[0.08]">
                          <th
                            scope="row"
                            className="py-3 pr-4 text-left text-[0.8125rem] font-normal text-ink"
                          >
                            {row.metric}
                          </th>
                          <td className="py-3 pr-4 font-mono text-[0.8125rem] text-accent">
                            {row.avg}
                          </td>
                          <td className="py-3 pr-4 font-mono text-[0.75rem] text-muted">
                            {row.min}
                          </td>
                          <td className="py-3 font-mono text-[0.75rem] text-muted">{row.max}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="label mt-10">Still open</p>
              </>
            ) : (
              <div className="rounded-lg border border-accent/20 bg-accent/[0.04] p-4">
                <p className="text-[0.8125rem] leading-relaxed text-muted">
                  <span className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-accent">
                    Not yet measured
                  </span>
                  <span className="mx-2 text-line/30">/</span>
                  This build has no published benchmark numbers. Below is the measurement
                  plan I would run before claiming any.
                </p>
              </div>
            )}

            <dl className="mt-4 border-t border-line/[0.08]">
              {project.evaluation.map((row) => (
                <div
                  key={row.metric}
                  className="grid grid-cols-1 gap-2 border-b border-line/[0.08] py-5 sm:grid-cols-[11rem_1fr] sm:gap-6"
                >
                  <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-ink">
                    {row.metric}
                  </dt>
                  <dd>
                    <p className="text-sm leading-relaxed text-muted">{row.method}</p>
                    <p className="mt-1.5 text-[0.75rem] leading-relaxed text-faint">
                      <span className="font-mono uppercase tracking-[0.1em]">why</span>
                      <span className="mx-1.5 text-line/30">/</span>
                      {row.why}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </Block>

          {/* next */}
          <Block id="next" index="07" title="What I would do next">
            <ol className="space-y-3">
              {project.next.map((item, i) => (
                <li key={item} className="flex gap-4">
                  <span className="font-mono text-[0.625rem] tracking-[0.14em] text-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-relaxed text-muted">{item}</span>
                </li>
              ))}
            </ol>
          </Block>

          <div className="mt-4 flex flex-col gap-4 rounded-xl border border-line/[0.1] bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Want to go deeper on this build — the code, the trade-offs, or what I would
              change now?
            </p>
            <a href="mailto:sanjaysridhar987@gmail.com?subject=Question%20about%20a%20project" className="btn btn-primary shrink-0">
              Ask me about it
            </a>
          </div>

          {/* prev / next */}
          <nav aria-label="More case studies" className="mt-10 grid gap-3 sm:grid-cols-2">
            <Link
              href={`/work/${prev.slug}`}
              className="group rounded-xl border border-line/[0.1] bg-surface p-5 transition-colors hover:border-accent/35"
            >
              <span className="font-mono text-[0.5938rem] uppercase tracking-[0.14em] text-faint">
                ← Previous
              </span>
              <p className="mt-2 font-display text-base text-ink transition-colors group-hover:text-accent">
                {prev.title}
              </p>
            </Link>
            <Link
              href={`/work/${next.slug}`}
              className="group rounded-xl border border-line/[0.1] bg-surface p-5 text-right transition-colors hover:border-accent/35"
            >
              <span className="font-mono text-[0.5938rem] uppercase tracking-[0.14em] text-faint">
                Next →
              </span>
              <p className="mt-2 font-display text-base text-ink transition-colors group-hover:text-accent">
                {next.title}
              </p>
            </Link>
          </nav>
        </article>
      </div>
    </div>
  );
}