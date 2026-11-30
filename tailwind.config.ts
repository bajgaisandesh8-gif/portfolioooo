import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#000", volt: "#8fbf9b", violet: "#5f9270", cyan: "#c4e8ce", mint: "#a8d8b3", mist: "#a7b0c8" },
    fontFamily: { display: ["'Syne Variable'", "sans-serif"], body: ["'Manrope Variable'", "system-ui", "sans-serif"] },
  } },
  plugins: [],
} satisfies Config;
