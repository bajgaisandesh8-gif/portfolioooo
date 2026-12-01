"use client";

import { useEffect, useState } from "react";
import { INTRO_SEEN_KEY } from "@/lib/site";

// The whole intro is animated with CSS (see "Welcome intro" in globals.css), so the name is
// visible on first paint instead of waiting for JavaScript. JS only decides when it closes.
const SHOW_MS = 2300;
const REDUCED_SHOW_MS = 700;
const CSS_FALLBACK_HIDE_MS = 3400; // matches the intro-out delay in globals.css
const LEAVE_MS = 450;

// Storage can be blocked (private mode, strict privacy settings); the intro then simply plays.
function introSeen() {
  try { return sessionStorage.getItem(INTRO_SEEN_KEY) === "1"; } catch { return false; }
}
function markIntroSeen() {
  try { sessionStorage.setItem(INTRO_SEEN_KEY, "1"); } catch { /* ignore */ }
}

type Phase = "showing" | "leaving" | "gone";

export default function Loader() {
  const [phase, setPhase] = useState<Phase>("showing");

  // Marked as seen only when the intro actually closes, so re-running the effect is safe.
  const dismiss = () => {
    markIntroSeen();
    setPhase((current) => (current === "showing" ? "leaving" : current));
  };

  useEffect(() => {
    // performance.now() counts from navigation start, roughly when the CSS animation began.
    const elapsed = performance.now();
    if (introSeen() || elapsed > CSS_FALLBACK_HIDE_MS) {
      // Already played this session, or JS arrived so late that CSS has hidden it already.
      markIntroSeen();
      setPhase("gone");
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(dismiss, Math.max(0, (reduce ? REDUCED_SHOW_MS : SHOW_MS) - elapsed));
    window.addEventListener("keydown", dismiss);
    window.addEventListener("wheel", dismiss, { passive: true });
    window.addEventListener("touchmove", dismiss, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("wheel", dismiss);
      window.removeEventListener("touchmove", dismiss);
    };
  }, []);

  useEffect(() => {
    if (phase !== "leaving") return;
    const timer = window.setTimeout(() => setPhase("gone"), LEAVE_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "gone") return null;

  const d = (seconds: number) => ({ "--d": `${seconds}s` }) as React.CSSProperties;

  return (
    <div
      data-intro-loader
      onClick={dismiss}
      className={`intro fixed inset-0 z-[200] grid cursor-pointer place-items-center overflow-hidden bg-[#05080b] px-5 ${
        phase === "leaving" ? "is-leaving" : ""
      }`}
      role="status"
      aria-label="Welcome to Sandesh Bajgai portfolio"
    >
      <div className="loader-grid absolute inset-0" aria-hidden="true" />
      <div className="loader-glow loader-glow-one absolute" aria-hidden="true" />
      <div className="loader-glow loader-glow-two absolute" aria-hidden="true" />

      <div className="relative z-10 w-[min(88vw,620px)] text-center" aria-hidden="true">
        <p className="intro-reveal mb-7 text-[10px] font-semibold tracking-[0.42em] text-emerald-200/80 sm:text-xs" style={d(0.05)}>
          WELCOME TO
        </p>

        {/* Not an <h1>: the hero owns the page's only top-level heading. */}
        <div className="overflow-hidden pb-1">
          <p
            className="intro-reveal font-display text-[clamp(2.2rem,10.5vw,4.8rem)] font-black leading-[0.86] tracking-[-0.075em] text-white"
            style={d(0.15)}
          >
            SANDESH
          </p>
        </div>

        <div className="mt-1 overflow-hidden pb-1">
          <p
            className="intro-reveal grad font-display text-[clamp(2.2rem,10.5vw,4.8rem)] font-black leading-[0.9] tracking-[-0.075em]"
            style={d(0.35)}
          >
            BAJGAI<span className="text-cyan">.</span>
          </p>
        </div>

        <div className="intro-reveal mt-8 flex items-center justify-center gap-3" style={d(0.7)}>
          <span className="h-px w-8 bg-emerald-300/50" />
          <span className="text-[10px] font-semibold tracking-[0.32em] text-mist/75 sm:text-xs">
            PORTFOLIO <span className="text-emerald-300">·</span> 2026
          </span>
          <span className="h-px w-8 bg-emerald-300/50" />
        </div>

        <div className="mx-auto mt-12 h-px w-full max-w-[340px] overflow-hidden bg-white/10">
          <div className="intro-bar h-full bg-gradient-to-r from-emerald-300 via-cyan to-violet" />
        </div>

        <p className="intro-reveal mt-4 text-[9px] font-medium tracking-[0.3em] text-mist/45" style={d(1.3)}>
          CURIOSITY INTO CREATION
        </p>
      </div>

      <span className="absolute bottom-7 left-7 text-[9px] tracking-[0.2em] text-white/25" aria-hidden="true">
        SB<span className="text-emerald-300">/</span>01
      </span>
      <span className="absolute bottom-7 right-7 text-[9px] tracking-[0.2em] text-white/25" aria-hidden="true">
        ITAHARI, NEPAL
      </span>
    </div>
  );
}
