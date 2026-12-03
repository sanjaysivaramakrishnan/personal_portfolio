import Link from "next/link";
import type { Project } from "@/lib/projects";

export function ProjectCard({
  project,
  index,
  wide = false,
}: {
  project: Project;
  index: number;
  wide?: boolean;
}) {
  const n = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/work/${project.slug}`}
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-line/[0.1] bg-surface p-6 transition-colors duration-300 hover:border-accent/35 hover:bg-elevated/60 sm:p-7 ${
        wide ? "lg:col-span-2" : ""
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="flex items-center justify-between">
        <span className="font-mono text-2xs tracking-[0.16em] text-faint">{n}</span>
        <span className="font-mono text-2xs uppercase tracking-[0.14em] text-faint">
          {project.year}
        </span>
      </div>

      <div className={wide ? "mt-10" : "mt-8"}>
        <span className="label text-accent">{project.kicker}</span>
        <h3
          className={`mt-2.5 font-display font-semibold tracking-tight text-ink ${
            wide ? "text-2xl sm:text-[1.9rem]" : "text-xl sm:text-2xl"
          }`}
        >
          {project.title}
        </h3>
        <p
          className={`mt-3 leading-relaxed text-muted ${
            wide ? "max-w-2xl text-[0.9375rem]" : "text-sm"
          }`}
        >
          {wide ? project.oneLiner : project.summary}
        </p>
      </div>

      <div className="mt-auto pt-7">
        <dl
          className={`grid gap-px overflow-hidden rounded-lg border border-line/[0.08] bg-line/[0.08] ${
            project.stats.length === 3 ? "grid-cols-3" : "grid-cols-2"
          }`}
        >
          {project.stats.map((stat) => (
            <div key={stat.label} className="bg-surface px-3 py-2.5">
              <dt className="font-mono text-[0.5938rem] uppercase tracking-[0.1em] text-faint">
                {stat.label}
              </dt>
              <dd className="mt-0.5 font-display text-sm text-ink">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 flex items-center justify-between gap-4">
          <ul className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, wide ? 6 : 3).map((tag) => (
              <li
                key={tag}
                className="rounded border border-line/[0.1] px-1.5 py-0.5 font-mono text-[0.625rem] text-faint"
              >
                {tag}
              </li>
            ))}
          </ul>
          <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-2xs uppercase tracking-[0.12em] text-muted transition-colors group-hover:text-accent">
            Case study
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
              <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}