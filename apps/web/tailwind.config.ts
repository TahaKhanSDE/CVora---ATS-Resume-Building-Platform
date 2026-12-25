import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blueprint: "#0284c7",
        carbon: "#141413",
        crimson: "#e11d48",
        kraft: "#efece6",
        mint: "#10b981",
        newsprint: "#f9f6f0",
        ochre: "#f59e0b"
      },
      boxShadow: {
        brutal: "4px 4px 0 #141413",
        "brutal-lg": "6px 6px 0 #141413",
        "brutal-sm": "2px 2px 0 #141413"
      },
      fontFamily: {
        body: ['"Plus Jakarta Sans"', "sans-serif"],
        display: ["Syne", "sans-serif"],
        hand: ["Caveat", "cursive"],
        mono: ['"JetBrains Mono"', "monospace"],
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
        serif: ['"Instrument Serif"', "serif"]
      }
    }
  }
};

export default config;
