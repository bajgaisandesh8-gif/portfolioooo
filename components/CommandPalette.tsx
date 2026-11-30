"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Search } from "lucide-react";

type PortfolioCommand = { label: string; detail: string; keywords: string; section?: string; href?: string };

const commands: PortfolioCommand[] = [
  { label: "Home", detail: "Back to my introduction", section: "top", keywords: "hero introduction sandesh profile" },
  { label: "About me", detail: "My background and direction", section: "about", keywords: "about story student itahari" },
  { label: "Cybersecurity", detail: "Security interests and learning", section: "skills", keywords: "ethical hacking kali linux security" },
  { label: "Networking", detail: "Networks, infrastructure and labs", section: "topology", keywords: "tcp ip dns dhcp subnetting wireshark" },
  { label: "Skills & tools", detail: "Technologies I am learning and using", section: "skills", keywords: "python javascript react nextjs sql docker ollama" },
  { label: "Projects", detail: "Explore what I am building", section: "projects", keywords: "socialshield netlab hospitality radix ai" },
  { label: "SocialShield", detail: "Phishing-awareness educational demo", section: "projects", keywords: "instaaware flask phishing awareness" },
  { label: "SANDESH HOSPITALITY", detail: "Hospitality operations platform", section: "projects", keywords: "hotel hospitality full stack" },
  { label: "NETLAB", detail: "Networking education project", section: "projects", keywords: "network lab education" },
  { label: "Field notes", detail: "Practical learning notes", section: "field-notes", keywords: "labs practice learning" },
  { label: "Achievements", detail: "Skill Hunt and hackathon results", section: "achievements", keywords: "awards first place third place hackathon" },
  { label: "My journey", detail: "A timeline of learning and building", section: "journey", keywords: "timeline education college" },
  { label: "Contact", detail: "Ways to get in touch", section: "contact", keywords: "email message contact" },
  { label: "GitHub", detail: "Browse my public repositories", href: "https://github.com/bajgaisandesh8-gif", keywords: "source code repos github" },
];

export default function CommandPalette() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [focused, setFocused] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    const matches = term
      ? commands.filter((item) => `${item.label} ${item.detail} ${item.keywords}`.toLowerCase().includes(term))
      : commands;
    return matches.slice(0, 7);
  }, [query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
      if (event.key === "Escape") {
        setFocused(false);
        inputRef.current?.blur();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setFocused(false);
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  useEffect(() => setActive(0), [query]);

  function runCommand(item: PortfolioCommand) {
    setFocused(false);
    if (item.href) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      return;
    }
    if (item.section) window.location.hash = item.section;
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
    } else if (event.key === "Escape") {
      setFocused(false);
      inputRef.current?.blur();
    }
  }

  const showResults = focused;

  return (
    <div ref={rootRef} className="portfolio-search relative z-30 w-full max-w-xl">
      <div className={`portfolio-search-shell flex items-center gap-3 rounded-2xl border px-4 transition-all ${focused ? "is-focused" : ""}`}>
        <Search size={19} aria-hidden="true" className="shrink-0 text-cyan" />
        <label htmlFor="portfolio-search-input" className="sr-only">Search this portfolio</label>
        <input
          ref={inputRef}
          id="portfolio-search-input"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={showResults}
          aria-controls="portfolio-search-results"
          aria-activedescendant={focused && filtered[active] ? `portfolio-result-${active}` : undefined}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search anything about me..."
          className="min-w-0 flex-1 bg-transparent py-4 text-sm text-white outline-none placeholder:text-mist/65 sm:text-[15px]"
        />
        <kbd className="hidden shrink-0 rounded-lg border border-white/10 bg-white/[.05] px-2 py-1 text-[10px] text-mist sm:inline-flex">CTRL K</kbd>
      </div>
      {showResults && (
        <div className="portfolio-search-results glass absolute inset-x-0 top-[calc(100%+10px)] overflow-hidden rounded-2xl p-2 shadow-2xl">
          <p className="px-3 pb-2 pt-1 text-[9px] font-bold tracking-[.2em] text-mist/70">
            {query.trim() ? "MATCHING RESULTS" : "TRY EXPLORING"}
          </p>
          {filtered.length ? (
            <ul id="portfolio-search-results" role="listbox" aria-label="Portfolio search results">
              {filtered.map((item, index) => (
                <li key={item.label} role="option" aria-selected={active === index}>
                  <button
                    id={`portfolio-result-${index}`}
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onClick={() => runCommand(item)}
                    className={`flex w-full items-center justify-between gap-4 rounded-xl px-3 py-3 text-left transition ${active === index ? "bg-white/[.09] text-white" : "text-mist hover:bg-white/[.05] hover:text-white"}`}
                  >
                    <span className="min-w-0">
                      <strong className="block truncate text-sm font-semibold">{item.label}</strong>
                      <span className="mt-0.5 block truncate text-xs text-mist">{item.detail}</span>
                    </span>
                    <ArrowRight size={15} className={active === index ? "shrink-0 text-cyan" : "shrink-0 opacity-35"} />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3 py-5 text-center text-sm text-mist">No matches yet. Try “projects”, “networking” or “cybersecurity”.</p>
          )}
          <div className="flex items-center justify-between border-t border-white/10 px-3 pt-2 text-[10px] text-mist/65">
            <span>↑ ↓ to navigate · Enter to open</span>
            <span>ESC TO CLOSE</span>
          </div>
        </div>
      )}
    </div>
  );
}
