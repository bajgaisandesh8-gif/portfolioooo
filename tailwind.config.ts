import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#000", volt: "#3b82ff", violet: "#8b5cf6", cyan: "#22d3ee", mist: "#a7b0c8" },
    fontFamily: { display: ["'Syne Variable'", "sans-serif"], body: ["'Manrope Variable'", "system-ui", "sans-serif"] },
  } },
  plugins: [],
} satisfies Config;
