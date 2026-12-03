"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "constraints", label: "Constraints" },
  { id: "architecture", label: "Architecture" },
  { id: "decisions", label: "Decisions" },
  { id: "shipped", label: "Shipped" },
  { id: "evaluation", label: "Evaluation" },
  { id: "next", label: "Next" },
];

export function CaseStudyRail() {
  const [active, setActive] = useState("overview");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const visible = new Map<string, number>();

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visible.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
          });
          let best = "overview";
          let bestRatio = 0;
          visible.forEach((ratio, key) => {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              best = key;
            }
          });
          if (bestRatio > 0) setActive(best);
        },
        { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.15, 0.4, 0.75, 1] },
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav
      aria-label="Case study sections"
      className="sticky top-24 hidden w-44 shrink-0 lg:block"
    >
      <p className="label mb-4">Contents</p>
      <ul className="space-y-1">
        {sections.map((section) => {
          const isActive = active === section.id;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={`group flex items-center gap-2.5 py-1 font-mono text-[0.6875rem] transition-colors ${
                  isActive ? "text-ink" : "text-faint hover:text-muted"
                }`}
              >
                <span
                  className={`h-px transition-all duration-300 ${
                    isActive ? "w-4 bg-accent" : "w-2 bg-line/25 group-hover:bg-line/40"
                  }`}
                  aria-hidden="true"
                />
                {section.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}