"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import CommandPalette from "./CommandPalette";

// Same order as the sections on the page.
const links = [
  ["projects", "Work"],
  ["experience", "Experience"],
  ["about", "About"],
  ["skills", "Skills"],
  ["field-notes", "Notes"],
  ["journey", "Journey"],
  ["contact", "Contact"],
] as const;

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [shortcut, setShortcut] = useState("Ctrl K");

  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setShortcut("⌘K");

    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["top", ...links.map(([id]) => id)].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => event.matches && setMenuOpen(false);
    desktop.addEventListener("change", closeOnDesktop);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", closeOnDesktop);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
          scrolled || menuOpen ? "border-line bg-bg/85 backdrop-blur-md" : "border-transparent"
        }`}
      >
        <nav aria-label="Primary" className="mx-auto flex h-16 max-w-page items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="flex min-h-11 items-center gap-2.5 font-display text-[15px] font-semibold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-line-strong font-mono text-[11px] text-accent-ink">SB</span>
            <span>Sandesh Bajgai</span>
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {links.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className="relative block rounded-md px-3 py-2 text-[13px] text-mist transition-colors duration-200 hover:text-ink aria-[current=true]:text-ink"
                >
                  {label}
                  {active === id && (
                    <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-[13px] h-px bg-accent" transition={{ duration: 0.25 }} />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search the portfolio"
              className="flex h-10 items-center gap-2 rounded-lg border border-line px-3 text-[13px] text-mist transition-colors duration-200 hover:border-line-strong hover:text-ink"
            >
              <Search size={15} aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-faint md:inline">{shortcut}</kbd>
            </button>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-lg border border-line text-mist transition-colors duration-200 hover:text-ink lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.ul
              id="mobile-navigation"
              aria-label="Sections"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-line px-5 lg:hidden"
            >
              {links.map(([id, label]) => (
                <li key={id} className="border-b border-line last:border-0">
                  <a
                    href={`#${id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-12 items-center justify-between text-[15px] ${active === id ? "text-ink" : "text-mist"}`}
                  >
                    {label}
                    <span className="label text-faint">{active === id ? "●" : ""}</span>
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </header>

      {/* Outside the header: its backdrop-filter would otherwise trap the fixed dialog inside it. */}
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
