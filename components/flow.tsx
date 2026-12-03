import type { FlowStep } from "@/lib/projects";

export function Flow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
      {steps.map((step, i) => (
        <li key={step.label} className="flex flex-col gap-2 sm:flex-1 sm:flex-row sm:items-stretch">
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-1 rounded-lg border border-line/[0.1] bg-elevated px-3.5 py-3">
            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-ink">
              {step.label}
            </span>
            {step.detail ? (
              <span className="font-mono text-[0.6875rem] text-faint">{step.detail}</span>
            ) : null}
          </div>
          {i < steps.length - 1 ? (
            <div
              className="flex shrink-0 items-center justify-center py-0.5 text-faint sm:py-0"
              aria-hidden="true"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="rotate-90 sm:rotate-0"
              >
                <path
                  d="M3 8h9M8.5 4.5 12 8l-3.5 3.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          ) : null}
        </li>
      ))}
    </ol>
  );
}