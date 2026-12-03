import Link from "next/link";
import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import { principles, proofStats, site, socials } from "@/lib/site";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { CopyEmail } from "@/components/copy-email";

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.intro,
};

function Arrow() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      {/* ---------------------------------------------------------------- hero */}
      <section className="relative overflow-hidden border-b border-line/[0.08]">
        <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-40 top-[-10rem] h-[28rem] w-[28rem] rounded-full bg-accent/[0.07] blur-[120px]" aria-hidden="true" />

        <div className="shell relative pb-16 pt-14 sm:pb-24 sm:pt-20 lg:pt-24">
          <div className="grid items-end gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
            <div>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-line/[0.14] bg-surface/70 py-1.5 pl-2.5 pr-3.5 backdrop-blur">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                  {site.availability}
                </span>
              </div>

              <h1 className="mt-7 font-display text-[clamp(2.5rem,6.4vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink">
                I build AI systems that leave the{" "}
                <span className="text-accent">notebook</span>.
              </h1>

              <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-muted">
                Final-year B.E. AI &amp; ML student in Chennai. I&apos;ve shipped an
                OpenAI-compatible LLM serving platform that runs at{" "}
                <span className="text-ink">51.5 tok/s on a 6 GB laptop GPU</span>,
                pretrained a GPT-2 on a single A100, and built agentic and retrieval
                systems that run end to end.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link href="/work" className="btn btn-primary h-11">
                  View the work
                  <Arrow />
                </Link>
                <a
                  href={site.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost h-11"
                >
                  Résumé
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M8 3v7M5 7.5 8 10.5l3-3M3.5 13h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <CopyEmail className="ml-1 h-11" />
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[0.625rem] uppercase tracking-[0.13em] text-faint">
                <span>{site.location}</span>
                <span className="hidden h-3 w-px bg-line/20 sm:block" aria-hidden="true" />
                <span>{site.timezone}</span>
                <span className="hidden h-3 w-px bg-line/20 sm:block" aria-hidden="true" />
                <span>B.E. AI &amp; ML · 2027</span>
              </div>
            </div>

            {/* status panel */}
            <div className="relative">
              <div className="absolute inset-x-6 -bottom-3 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" aria-hidden="true" />
              <div className="card relative overflow-hidden bg-surface/80 backdrop-blur">
                <div className="flex items-center justify-between border-b border-line/[0.1] px-5 py-3">
                  <span className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-faint">
                    ./status
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-emerald-400">
                    <span className="h-1 w-1 rounded-full bg-emerald-400" aria-hidden="true" />
                    live
                  </span>
                </div>

                <dl className="space-y-3.5 px-5 py-5">
                  {[
                    { k: "role", v: "AI / ML Engineer" },
                    { k: "focus", v: "inference · retrieval · vision" },
                    { k: "shipping", v: "YourLLM · 51.5 tok/s" },
                    { k: "basis", v: "Chennai, IN · remote-ready" },
                    { k: "next", v: "AI engineering internship" },
                  ].map((row) => (
                    <div key={row.k} className="grid grid-cols-[4.75rem_1fr] items-baseline gap-3">
                      <dt className="font-mono text-[0.5938rem] uppercase tracking-[0.12em] text-faint">
                        {row.k}
                      </dt>
                      <dd className="text-[0.8125rem] leading-snug text-ink">{row.v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="border-t border-line/[0.1] px-5 py-3.5 font-mono text-[0.6875rem] text-faint">
                  <span className="text-accent">$</span> open to relocate
                  <span className="ml-0.5 inline-block h-3 w-1.5 translate-y-px animate-blink bg-accent" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- proof strip */}
      <section aria-label="At a glance" className="border-b border-line/[0.08]">
        <div className="shell">
          <div className="grid grid-cols-2 gap-px bg-line/[0.08] md:grid-cols-4">
            {proofStats.map((stat) => (
              <div key={stat.label} className="bg-bg px-1 py-7 sm:px-3">
                <p className="font-display text-2xl font-medium tracking-tight text-ink">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-[0.625rem] uppercase tracking-[0.13em] text-muted">
                  {stat.label}
                </p>
                <p className="mt-1 text-[0.6875rem] text-faint">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- selected work */}
      <section className="shell py-20 sm:py-24">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="Selected work"
            title="Five systems, five different problems."
            description="Each one is documented end to end: the constraint, the decisions I made, what shipped, and what I have not measured yet."
            action={
              <Link href="/work" className="btn btn-ghost">
                All projects
                <Arrow />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i === 0 ? 0 : 0.05} className={i === 0 ? "lg:col-span-2" : ""}>
              <ProjectCard project={project} index={i} wide={i === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------- approach */}
      <section className="border-y border-line/[0.08] bg-surface/40">
        <div className="shell py-20 sm:py-24">
          <Reveal>
            <SectionHeading
              index="02"
              eyebrow="How I work"
              title="Three rules I keep coming back to."
            />
          </Reveal>

          <div className="mt-12 grid gap-px bg-line/[0.08] md:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.06}>
                <div className="h-full bg-bg p-7">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[0.625rem] tracking-[0.16em] text-accent">{p.n}</span>
                    <span className="h-px flex-1 bg-line/[0.14]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-display text-lg leading-snug text-ink">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ about cue */}
      <section className="shell py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <Reveal>
            <div>
              <div className="flex items-center gap-3">
                <span className="label text-accent">03</span>
                <span className="h-px w-8 bg-accent/40" aria-hidden="true" />
                <span className="label">About</span>
              </div>
              <h2 className="mt-4 max-w-xl text-[1.75rem] leading-[1.15] sm:text-[2.25rem]">
                The model is maybe ten percent of the job.
              </h2>
              <div className="prose-block mt-5 max-w-xl">
                <p>
                  I started with classical ML — scikit-learn, feature engineering, model
                  comparison. Then deep learning, then the part that actually decides whether
                  anything ships: containers, inference servers, streaming, and evaluation.
                </p>
                <p>
                  Most of what I build now lives at that boundary. Getting vLLM to stream
                  cleanly through a gateway. Keeping a RAG index persistent across deploys.
                  Making an alert useful enough that a security guard leaves it switched on.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Link href="/about" className="inline-flex items-center gap-2 font-mono text-2xs uppercase tracking-[0.14em] text-ink transition-colors hover:text-accent">
                  Full background
                  <Arrow />
                </Link>
                <Link href="/work" className="inline-flex items-center gap-2 font-mono text-2xs uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink">
                  Project index
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card divide-y divide-line/[0.08]">
              {[
                { k: "Education", v: "B.E. Artificial Intelligence & Machine Learning", n: "Saveetha Engineering College · 2023–2027 · CGPA 8.0" },
                { k: "Certification", v: "AWS Certified Cloud Practitioner", n: "Amazon Web Services · Sep 2026" },
                { k: "Focus", v: "LLM infrastructure, retrieval, applied vision", n: "Python · PyTorch · FastAPI · Docker" },
                { k: "Based", v: "Chennai, Tamil Nadu, India", n: "IST (UTC+5:30) · open to relocation" },
              ].map((row) => (
                <div key={row.k} className="p-6">
                  <p className="label">{row.k}</p>
                  <p className="mt-2 text-[0.9375rem] leading-snug text-ink">{row.v}</p>
                  <p className="mt-1.5 font-mono text-[0.6875rem] leading-relaxed text-faint">{row.n}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- contact */}
      <section className="relative overflow-hidden border-t border-line/[0.08]">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-32 bottom-[-14rem] h-[26rem] w-[26rem] rounded-full bg-accent/[0.08] blur-[120px]" aria-hidden="true" />

        <div className="shell relative py-20 sm:py-28">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="label text-accent">04</span>
              <span className="h-px w-8 bg-accent/40" aria-hidden="true" />
              <span className="label">Contact</span>
            </div>

            <h2 className="mt-5 max-w-3xl font-display text-[clamp(2rem,5vw,3.4rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-ink">
              Have a problem that needs a model in production?
            </h2>

            <a
              href={`mailto:${site.email}`}
              className="group mt-8 inline-flex items-baseline gap-3 font-display text-lg tracking-tight text-ink sm:text-xl"
            >
              <span className="border-b border-line/20 pb-1 transition-colors group-hover:border-accent group-hover:text-accent">
                {site.email}
              </span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="translate-y-0.5 text-faint transition-all group-hover:-translate-y-0.5 group-hover:text-accent">
                <path d="M4 12 12 4M6 4h6v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>

            <div className="mt-10 flex flex-col gap-6 border-t border-line/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
              <CopyEmail />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}