import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#000", volt: "#8b5cf6", violet: "#a78bfa", cyan: "#67e8f9", mint: "#38bdf8", mist: "#a7b0c8" },
    fontFamily: { display: ["'Syne Variable'", "sans-serif"], body: ["'Manrope Variable'", "system-ui", "sans-serif"] },
  } },
  plugins: [],
} satisfies Config;
