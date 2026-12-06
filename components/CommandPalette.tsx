"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CornerDownLeft, Search, X } from "lucide-react";

type Command = { label: string; detail: string; keywords: string; section?: string; href?: string };

const commands: Command[] = [
  { label: "Selected work", detail: "All projects", section: "projects", keywords: "projects portfolio work" },
  { label: "RADIX AI", detail: "AI-assisted hospital management · 3rd place", section: "project-radix-ai", keywords: "hackathon xray x-ray hospital ai doctor" },
  { label: "Skill Hunt", detail: "Website development competition · 1st place", section: "achievements", keywords: "kitc kasturi competition website award" },
  { label: "TankSathi", detail: "Water-tank and septic-tank service platform", section: "project-tanksathi", keywords: "tanksathi water tank septic service marketplace" },
  { label: "NET-LAB", detail: "Interactive networking lab", section: "project-netlab", keywords: "networking networkhub topology packet subnetting" },
  { label: "SocialShield", detail: "Phishing-awareness simulation", section: "project-socialshield", keywords: "instaaware phishing flask security awareness" },
  { label: "SANDESH HOSPITALITY", detail: "Hotel management platform (planning)", section: "project-hospitality", keywords: "hotel hospitality saas nextjs supabase" },
  { label: "Experience", detail: "Six-month internship at Soaltee", section: "experience", keywords: "internship soaltee work job" },
  { label: "Achievements", detail: "Competition results", section: "achievements", keywords: "awards first third place wins" },
  { label: "About", detail: "Background and direction", section: "about", keywords: "story student itahari kasturi" },
  { label: "Skills", detail: "What I work with, and how", section: "skills", keywords: "python javascript react linux kali wireshark docker" },
  { label: "Capability map", detail: "How the areas connect", section: "topology", keywords: "map network areas" },
  { label: "Lab notes", detail: "Practical learning notes", section: "field-notes", keywords: "labs vmware kali wireshark notes" },
  { label: "GitHub activity", detail: "Recent public commits and PRs", section: "activity", keywords: "commits github shipping" },
  { label: "Journey", detail: "Milestones so far", section: "journey", keywords: "timeline history" },
  { label: "Contact", detail: "Send a message", section: "contact", keywords: "email message hire" },
  { label: "GitHub profile", detail: "github.com/bajgaisandesh8-gif", href: "https://github.com/bajgaisandesh8-gif", keywords: "source code repos" },
];

export default function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return term ? commands.filter((c) => `${c.label} ${c.detail} ${c.keywords}`.toLowerCase().includes(term)) : commands;
  }, [query]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      document.body.style.overflow = previousOverflow;
      setQuery("");
      returnFocus.current?.focus?.();
    };
  }, [open]);

  function run(command: Command) {
    onClose();
    if (command.href) {
      window.open(command.href, "_blank", "noopener,noreferrer");
      return;
    }
    if (command.section) {
      // Wait a frame so the body scroll lock is released before jumping.
      requestAnimationFrame(() => {
        document.getElementById(command.section!)?.scrollIntoView({ block: "start" });
        history.replaceState(null, "", `#${command.section}`);
      });
    }
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") { event.preventDefault(); onClose(); }
    else if (event.key === "ArrowDown" && results.length) { event.preventDefault(); setActive((i) => (i + 1) % results.length); }
    else if (event.key === "ArrowUp" && results.length) { event.preventDefault(); setActive((i) => (i - 1 + results.length) % results.length); }
    else if (event.key === "Enter" && results[active]) { event.preventDefault(); run(results[active]); }
    else if (event.key === "Tab") {
      const focusable = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('input:not([disabled]), button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'));
      if (focusable.length < 2) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  }

  useEffect(() => {
    document.getElementById(`palette-option-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(event) => event.target === event.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search the portfolio"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onKeyDown={onKeyDown}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line-strong bg-raised shadow-[0_30px_80px_-20px_rgba(0,0,0,.8)]"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={17} className="shrink-0 text-faint" aria-hidden="true" />
              <label htmlFor="palette-input" className="sr-only">Search the portfolio</label>
              <input
                ref={inputRef}
                id="palette-input"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-results"
                aria-autocomplete="list"
                aria-activedescendant={results[active] ? `palette-option-${active}` : undefined}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects, skills, sections…"
                className="h-14 min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-faint"
              />
              <button type="button" onClick={onClose} aria-label="Close search" className="grid h-9 w-9 shrink-0 place-items-center rounded-md text-faint transition-colors hover:bg-white/[.06] hover:text-ink"><X size={16} aria-hidden="true" /></button>
            </div>

            {results.length ? (
              <ul id="palette-results" role="listbox" aria-label="Results" className="max-h-[min(55vh,420px)] overflow-y-auto p-2">
                {results.map((command, index) => (
                  <li
                    key={command.label}
                    id={`palette-option-${index}`}
                    role="option"
                    aria-selected={active === index}
                    onMouseMove={() => setActive(index)}
                    onClick={() => run(command)}
                    className={`flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 transition-colors duration-150 ${
                      active === index ? "bg-white/[.06] text-ink" : "text-mist"
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">{command.label}</span>
                      <span className="block truncate text-xs text-faint">{command.detail}</span>
                    </span>
                    {command.href
                      ? <ArrowUpRight size={15} className="shrink-0 text-faint" aria-hidden="true" />
                      : active === index && <CornerDownLeft size={14} className="shrink-0 text-accent-ink" aria-hidden="true" />}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-4 py-8 text-center text-sm text-mist">No matches. Try &quot;projects&quot;, &quot;networking&quot; or &quot;internship&quot;.</p>
            )}

            <div className="label flex items-center justify-between border-t border-line px-4 py-2.5 text-faint">
              <span>↑ ↓ to move · Enter to open</span>
              <span>{results.length} results</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
