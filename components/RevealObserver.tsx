"use client";

import { useEffect } from "react";

// Fades [data-reveal] blocks in as they scroll into view. Seen blocks get a data-shown attribute
// (not a class: React rewrites className on re-render, which would hide them again). Content is visible by default:
// the hidden state only applies once this has run (html.js-reveal), so nothing stays
// invisible if JavaScript fails, and blocks already on screen are never hidden.
export default function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-shown", "");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const track = (el: Element) => {
      if (el.hasAttribute("data-shown")) return;
      if (el.getBoundingClientRect().top < window.innerHeight) el.setAttribute("data-shown", "");
      else io.observe(el);
    };

    document.querySelectorAll("[data-reveal]").forEach(track);
    document.documentElement.classList.add("js-reveal");

    // Blocks rendered later (filters, toggles) are tracked too, so they never stay hidden.
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches("[data-reveal]")) track(node);
          node.querySelectorAll("[data-reveal]").forEach(track);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      document.documentElement.classList.remove("js-reveal");
    };
  }, []);

  return null;
}
