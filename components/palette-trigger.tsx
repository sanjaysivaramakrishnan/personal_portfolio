"use client";

import { useEffect, useState } from "react";

export function openCommandPalette() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event("open-command-palette"));
}

export function CommandPaletteTrigger({ className = "" }: { className?: string }) {
  const [mod, setMod] = useState("⌘");

  useEffect(() => {
    const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    if (!isMac) setMod("Ctrl");
  }, []);

  return (
    <button
      type="button"
      onClick={openCommandPalette}
      className={`group inline-flex h-9 items-center gap-2 rounded-full border border-line/[0.14] px-3 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-muted transition-colors hover:border-line/30 hover:text-ink ${className}`}
    >
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="7" cy="7" r="4.2" stroke="currentColor" strokeWidth="1.4" />
        <path d="m10.2 10.2 2.8 2.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span aria-hidden="true" className="hidden sm:inline">
        Search
      </span>
      <kbd
        aria-hidden="true"
        className="hidden rounded border border-line/[0.16] px-1 py-0.5 text-[0.5625rem] text-faint sm:inline"
      >
        {mod}K
      </kbd>
      <span className="sr-only">Open command palette</span>
    </button>
  );
}