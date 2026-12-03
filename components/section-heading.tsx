import type { ReactNode } from "react";

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  className = "",
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between ${className}`}>
      <div className="max-w-2xl">
        <div className="flex items-center gap-3">
          <span className="label text-accent">{index}</span>
          <span className="h-px w-8 bg-accent/40" aria-hidden="true" />
          <span className="label">{eyebrow}</span>
        </div>
        <h2 className="mt-4 text-[1.75rem] leading-[1.15] sm:text-[2.25rem]">{title}</h2>
        {description ? (
          <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}