import type { Config } from "tailwindcss";

// Design tokens. One accent (teal) for interaction and status, amber only for awards.
// Contrast on `bg`: ink 16.9:1, mist 7.9:1, faint 5.2:1 — all pass WCAG AA for body text.
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#08090B",
        surface: "#0E1013",
        raised: "#14171B",
        line: "rgba(255,255,255,0.08)",
        "line-strong": "rgba(255,255,255,0.16)",
        ink: "#E8EAED",
        mist: "#A1A8B3",
        faint: "#7D8590",
        accent: { DEFAULT: "#2DD4BF", soft: "rgba(45,212,191,0.10)", ink: "#5EEAD4" },
        award: { DEFAULT: "#F5C451", soft: "rgba(245,196,81,0.10)" },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { page: "72rem" },
    },
  },
  plugins: [],
} satisfies Config;
