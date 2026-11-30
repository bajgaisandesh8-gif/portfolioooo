"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Command, Search, X } from "lucide-react";
import { createPortal } from "react-dom";

type PortfolioCommand = { label: string; detail: string; keywords: string; section?: string; href?: string };

const commands: PortfolioCommand[] = [
  { label: "Home", detail: "Back to the introduction", section: "top", keywords: "hero introduction" },
  { label: "Technical map", detail: "Explore the capability map", section: "topology", keywords: "network skills map" },
  { label: "About", detail: "Read about my direction", section: "about", keywords: "profile story" },
  { label: "Skills", detail: "Browse current learning areas", section: "skills", keywords: "technology tools" },
  { label: "Field notes", detail: "See practical learning notes", section: "field-notes", keywords: "labs practice" },
  { label: "Infrastructure gallery", detail: "View networking equipment photos", section: "field-gallery", keywords: "photos network hardware" },
  { label: "Projects", detail: "Explore selected work", section: "projects", keywords: "portfolio builds" },
  { label: "Journey", detail: "Follow my learning journey", section: "journey", keywords: "timeline" },
  { label: "Achievements", detail: "See competition results", section: "achievements", keywords: "awards wins" },
  { label: "Contact", detail: "Get in touch", section: "contact", keywords: "email message" },
  { label: "GitHub profile", detail: "Open my public repositories", href: "https://github.com/bajgaisandesh8-gif", keywords: "source code repos" },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const wasOpen = useRef(false);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return commands;
    return commands.filter((item) => `${item.label} ${item.detail} ${item.keywords}`.toLowerCase().includes(term));
  }, [query]);

  useEffect(() => {
    const onShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, []);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      setQuery("");
      setActive(0);
      inputRef.current?.focus();
    } else if (wasOpen.current) {
      wasOpen.current = false;
      triggerRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  function runCommand(item: PortfolioCommand) {
    setOpen(false);
    if (item.href) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      return;
    }
    if (item.section) {
      window.location.hash = item.section;
    }
  }

  function handleDialogKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key !== "Tab") return;
    const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    );
    if (!focusable?.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" && filtered.length) {
      event.preventDefault();
      setActive((current) => (current + 1) % filtered.length);
    } else if (event.key === "ArrowUp" && filtered.length) {
      event.preventDefault();
      setActive((current) => (current - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter" && filtered[active]) {
      event.preventDefault();
      runCommand(filtered[active]);
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="command-trigger glass inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white/85 transition hover:border-cyan/50 hover:text-white"
      >
        <Command size={15} className="text-cyan" />
        Quick jump
        <kbd className="ml-1 rounded-md border border-white/15 bg-white/[.06] px-1.5 py-0.5 text-[10px] text-mist">CTRL / ⌘ K</kbd>
      </button>

      {open && createPortal((
        <div
          className="command-backdrop fixed inset-0 z-[180] grid place-items-start px-4 pt-[16vh] sm:pt-[20vh]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="command-title"
            ref={panelRef}
            onKeyDown={handleDialogKeyDown}
            className="command-panel glass w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4">
              <Search size={18} className="shrink-0 text-cyan" />
              <label id="command-title" htmlFor="portfolio-command-search" className="sr-only">Search portfolio commands</label>
              <input
                ref={inputRef}
                id="portfolio-command-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search sections, projects, or links…"
                className="min-w-0 flex-1 bg-transparent py-4 text-sm text-white outline-none placeholder:text-mist/65"
              />
              <button type="button" onClick={() => setOpen(false)} aria-label="Close quick navigation" className="rounded-lg p-2 text-mist hover:bg-white/10 hover:text-white">
                <X size={17} />
              </button>
            </div>
            <div className="max-h-[min(55vh,420px)] overflow-y-auto p-2">
              {filtered.length ? (
                <ul aria-label="Navigation results">
                  {filtered.map((item, index) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onMouseEnter={() => setActive(index)}
                        onClick={() => runCommand(item)}
                        className={`flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3 text-left transition ${active === index ? "bg-white/[.09] text-white" : "text-mist hover:bg-white/[.05] hover:text-white"}`}
                      >
                        <span className="min-w-0">
                          <strong className="block text-sm font-semibold">{item.label}</strong>
                          <span className="mt-0.5 block text-xs text-mist">{item.detail}</span>
                        </span>
                        <ArrowRight size={15} className={active === index ? "shrink-0 text-cyan" : "shrink-0 opacity-35"} />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-4 py-8 text-center text-sm text-mist">No matching section or link.</p>
              )}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 text-[10px] tracking-wide text-mist/75">
              <span>Navigate with ↑ ↓ and Enter</span>
              <span>ESC TO CLOSE</span>
            </div>
          </section>
        </div>
      ), document.body)}
    </>
  );
}
