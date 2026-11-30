import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#000", volt: "#b9e8c4", violet: "#d5f3dc", cyan: "#c9f2d2", mint: "#aee5bc", mist: "#a7b0c8" },
    fontFamily: { display: ["'Syne Variable'", "sans-serif"], body: ["'Manrope Variable'", "system-ui", "sans-serif"] },
  } },
  plugins: [],
} satisfies Config;
