"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { projects } from "@/lib/projects";
import { site, socials } from "@/lib/site";

type Group = "Go" | "Projects" | "Elsewhere" | "Actions";

type Item = {
  id: string;
  label: string;
  hint?: string;
  group: Group;
  keywords?: string;
  action: () => void;
};

const groupOrder: Group[] = ["Go", "Projects", "Elsewhere", "Actions"];

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => {
      setOpen(false);
      router.push(href);
    };

    const external = (href: string) => () => {
      setOpen(false);
      window.open(href, "_blank", "noopener,noreferrer");
    };

    const toggleTheme = () => {
      const isDark = document.documentElement.classList.contains("dark");
      document.documentElement.classList.toggle("dark", !isDark);
      try {
        localStorage.setItem("theme", isDark ? "light" : "dark");
      } catch {}
      setOpen(false);
    };

    return [
      { id: "home", label: "Home", group: "Go", hint: "/", action: go("/") },
      { id: "work", label: "All work", group: "Go", hint: "/work", action: go("/work") },
      { id: "about", label: "About", group: "Go", hint: "/about", action: go("/about") },
      { id: "resume", label: "Resume", group: "Go", hint: "/resume", action: go("/resume") },
      ...projects.map<Item>((p) => ({
        id: `project-${p.slug}`,
        label: p.title,
        hint: p.kicker,
        group: "Projects",
        keywords: `${p.tags.join(" ")} ${p.oneLiner}`,
        action: go(`/work/${p.slug}`),
      })),
      ...socials.map<Item>((s) => ({
        id: `social-${s.label}`,
        label: s.label,
        hint: s.handle,
        group: "Elsewhere",
        action: external(s.href),
      })),
      {
        id: "email",
        label: "Copy email address",
        hint: site.email,
        group: "Actions",
        action: () => {
          navigator.clipboard?.writeText(site.email).catch(() => {});
          setOpen(false);
        },
      },
      {
        id: "resume-download",
        label: "Download resume PDF",
        hint: "resume.pdf",
        group: "Actions",
        action: () => {
          window.open(site.resumePath, "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "theme",
        label: "Toggle color theme",
        group: "Actions",
        action: toggleTheme,
      },
    ];
  }, [router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    const tokens = q.split(/\s+/);
    return items.filter((item) => {
      const haystack = `${item.label} ${item.hint ?? ""} ${item.group} ${item.keywords ?? ""}`.toLowerCase();
      return tokens.every((t) => haystack.includes(t));
    });
  }, [items, query]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
        return;
      }
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key === "/" && !typing) {
        event.preventDefault();
        setOpen(true);
      }
    };

    const onOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => window.clearTimeout(t);
    }
    setQuery("");
  }, [open]);

  useEffect(() => {
    itemRefs.current[active]?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function onInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => Math.min(i + 1, filtered.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      filtered[active]?.action();
    }
  }

  let cursor = 0;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[10vh] sm:pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <div
            className="absolute inset-0 bg-black/55 backdrop-blur-[3px]"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="relative flex max-h-[70vh] w-full max-w-xl flex-col overflow-hidden rounded-xl border border-line/[0.14] bg-surface shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
            initial={{ opacity: 0, y: -8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 border-b border-line/[0.1] px-4 py-3.5">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0 text-faint">
                <circle cx="7" cy="7" r="4.4" stroke="currentColor" strokeWidth="1.4" />
                <path d="m10.3 10.3 2.9 2.9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder="Jump to a project, page, or action…"
                aria-label="Search navigation and actions"
                className="w-full bg-transparent font-sans text-sm text-ink placeholder:text-faint focus:outline-none"
              />
              <kbd className="shrink-0 rounded border border-line/[0.14] px-1.5 py-0.5 font-mono text-[0.625rem] text-faint">
                esc
              </kbd>
            </div>

            <div className="overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center font-mono text-xs text-faint">
                  No matches for “{query}”
                </p>
              ) : (
                groupOrder.map((group) => {
                  const groupItems = filtered.filter((i) => i.group === group);
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={group} className="mb-1">
                      <div className="px-3 pb-1.5 pt-2 font-mono text-[0.5938rem] uppercase tracking-[0.16em] text-faint">
                        {group}
                      </div>
                      {groupItems.map((item) => {
                        const index = cursor++;
                        const isActive = index === active;
                        return (
                          <button
                            key={item.id}
                            ref={(el) => {
                              itemRefs.current[index] = el;
                            }}
                            type="button"
                            onMouseEnter={() => setActive(index)}
                            onClick={item.action}
                            className={`flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left transition-colors ${
                              isActive ? "bg-elevated" : "hover:bg-elevated/60"
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              {isActive ? (
                                <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="text-accent">
                                  <path d="M5 3.5v9l7-4.5-7-4.5Z" fill="currentColor" />
                                </svg>
                              ) : (
                                <span className="w-[11px]" aria-hidden="true" />
                              )}
                              <span className="text-[0.8125rem] text-ink">{item.label}</span>
                            </span>
                            {item.hint ? (
                              <span className="truncate font-mono text-[0.625rem] text-faint">
                                {item.hint}
                              </span>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-line/[0.1] px-4 py-2.5 font-mono text-[0.5938rem] uppercase tracking-[0.1em] text-faint">
              <span className="flex items-center gap-3">
                <span>↑↓ move</span>
                <span>↵ open</span>
              </span>
              <span className="hidden sm:inline">sanjay · portfolio</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}