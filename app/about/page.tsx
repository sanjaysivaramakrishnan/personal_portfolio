import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { certifications, site, skills, socials, timeline } from "@/lib/site";
import { Reveal } from "@/components/reveal";
import { CopyEmail } from "@/components/copy-email";

export const metadata: Metadata = {
  title: "About",
  description:
    "Final-year AI & ML student in Chennai building inference infrastructure, retrieval systems, and applied computer vision.",
};

export default function AboutPage() {
  return (
    <div className="shell">
      <header className="border-b border-line/[0.08] pb-12 pt-16 sm:pt-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-end lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <span className="label text-accent">About</span>
              <span className="h-px w-8 bg-accent/40" aria-hidden="true" />
              <span className="label">{site.location}</span>
            </div>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.2rem,5.5vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
              I care about what happens after the notebook.
            </h1>
            <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-muted">
              Final-year B.E. AI &amp; ML at Saveetha Engineering College. I build the parts
              around the model — serving, retrieval, evaluation, and the interface that makes
              it usable.
            </p>
          </div>

          <Reveal delay={0.05}>
            <figure className="mx-auto w-full max-w-[280px] lg:mx-0 lg:max-w-none">
              <div className="relative overflow-hidden rounded-xl border border-line/[0.1] bg-surface">
                <Image
                  src="/images/portrait.jpg"
                  alt="Sanjay Sivaramakrishnan M"
                  width={880}
                  height={1100}
                  priority
                  sizes="(min-width: 1024px) 300px, 280px"
                  className="h-auto w-full object-cover"
                />
                <span
                  className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/[0.06]"
                  aria-hidden="true"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-3 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-faint">
                <span>{site.role}</span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  Available
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </header>

      <div className="grid gap-14 py-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <div className="prose-block max-w-2xl space-y-5">
              <p className="!text-[1.0625rem] !text-ink/85">
                My work started the usual way — scikit-learn, feature engineering,
                comparing classifiers on a validation split. Then I shipped something and
                learned that the model is the small part.
              </p>
              <p>
                YourLLM came out of a practical frustration. I wanted a local model for a
                coding agent, and every path there was either a per-token bill or an
                afternoon of vLLM configuration. So I packaged the whole stack into one
                image, then spent most of the effort on the parts nobody demos: byte-clean
                SSE streaming, process supervision, key handling, and GPU pre-flight checks
                that fail before a user does.
              </p>
              <p>
                GPT-2 from scratch was the opposite exercise. No product, no users — just
                whether I could hold the entire training stack in my head: causal
                attention, weight tying, bf16, gradient accumulation, a cosine schedule,
                and a HellaSwag evaluation that isn&apos;t self-deception.
              </p>
              <p>
                Those two projects pulled me toward the same recurring question: what does
                this system need in order to be trusted? For the RAG backend, it was
                persistence and typed boundaries. For the surveillance pipeline, it was
                false positives per camera-hour — because a noisy alert gets unplugged.
              </p>
              <p>
                I&apos;m looking for an AI engineering internship or new-grad role where I
                can own something end to end, from the evaluation harness to the container
                it ships in.
              </p>
            </div>
          </Reveal>

          {/* timeline */}
          <section className="mt-16">
            <div className="flex items-center gap-3">
              <span className="label text-accent">01</span>
              <span className="h-px w-8 bg-accent/40" aria-hidden="true" />
              <h2 className="label">Timeline</h2>
            </div>

            <ol className="mt-8">
              {timeline.map((item, i) => (
                <li key={`${item.year}-${item.title}`} className="relative grid grid-cols-[3.5rem_1fr] gap-5 pb-8 last:pb-0 sm:grid-cols-[5rem_1fr] sm:gap-7">
                  {i < timeline.length - 1 ? (
                    <span className="absolute left-[calc(3.5rem+0.5rem)] top-2 h-full w-px bg-line/[0.1] sm:left-[calc(5rem+0.5rem)]" aria-hidden="true" />
                  ) : null}
                  <span className="pt-0.5 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-faint">
                    {item.year}
                  </span>
                  <div className="relative pb-1 pl-4">
                    <span className="absolute -left-[3px] top-[0.45rem] h-1.5 w-1.5 rounded-full border border-accent/60 bg-bg" aria-hidden="true" />
                    <h3 className="font-display text-[0.9375rem] font-medium leading-snug text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-faint">
                      {item.org}
                    </p>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* skills */}
          <section className="mt-16">
            <div className="flex items-center gap-3">
              <span className="label text-accent">02</span>
              <span className="h-px w-8 bg-accent/40" aria-hidden="true" />
              <h2 className="label">Skills, by honesty tier</h2>
            </div>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
              Anyone can list twenty tools. This is how confident I actually am in each
              one, and what I would not claim in an interview.
            </p>

            <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line/[0.08] bg-line/[0.08] lg:grid-cols-3">
              {skills.map((group) => (
                <div key={group.tier} className="bg-bg p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-sm font-medium text-ink">{group.tier}</h3>
                    <span className="font-mono text-[0.5938rem] uppercase tracking-[0.12em] text-faint">
                      {group.items.length} tools
                    </span>
                  </div>
                  <p className="mt-2 text-[0.75rem] leading-relaxed text-faint">{group.note}</p>
                  <ul className="mt-5 space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-[0.8125rem] text-muted">
                        <span className={`h-1 w-1 shrink-0 rounded-full ${group.tier === "Production" ? "bg-accent" : group.tier === "Working" ? "bg-accent/50" : "bg-line/30"}`} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* certifications */}
          <section className="mt-16">
            <div className="flex items-center gap-3">
              <span className="label text-accent">03</span>
              <span className="h-px w-8 bg-accent/40" aria-hidden="true" />
              <h2 className="label">Certifications</h2>
            </div>
            <ul className="mt-8 divide-y divide-line/[0.08] border-y border-line/[0.08]">
              {certifications.map((cert) => (
                <li key={cert.name} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <p className="text-[0.9375rem] text-ink">{cert.name}</p>
                    <p className="mt-0.5 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-faint">
                      {cert.issuer}
                    </p>
                  </div>
                  {cert.date ? (
                    <span className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-faint">
                      {cert.date}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Reveal delay={0.1}>
            <div className="card divide-y divide-line/[0.08]">
              <div className="p-6">
                <p className="label">Currently</p>
                <p className="mt-3 flex items-start gap-2.5 text-[0.9375rem] leading-snug text-ink">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                  {site.availability}
                </p>
                <p className="mt-2 pl-4 text-[0.75rem] leading-relaxed text-faint">
                  Based in {site.location} ({site.timezone}). Open to relocation and remote.
                </p>
              </div>

              <div className="p-6">
                <p className="label">Education</p>
                <p className="mt-2 text-[0.9375rem] leading-snug text-ink">
                  B.E. Artificial Intelligence &amp; Machine Learning
                </p>
                <p className="mt-1.5 font-mono text-[0.6875rem] leading-relaxed text-faint">
                  Saveetha Engineering College, Chennai · 2023–2027 · CGPA 8.0
                </p>
              </div>

              <div className="p-6">
                <p className="label">Links</p>
                <ul className="mt-3 space-y-2.5">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 text-[0.8125rem] text-muted transition-colors hover:text-ink"
                      >
                        <span>{s.label}</span>
                        <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                          <path d="M5 11 11 5M5.5 5H11v5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6">
                <a href={`mailto:${site.email}`} className="block font-mono text-[0.6875rem] text-accent hover:underline">
                  {site.email}
                </a>
                <div className="mt-3">
                  <CopyEmail />
                </div>
                <Link href="/resume" className="btn btn-ghost mt-4 h-9 w-full">
                  View résumé
                </Link>
              </div>
            </div>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}