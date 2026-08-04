import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050912",
        surface: "#0a0f1e",
        surface2: "#0f1626",
        line: "#1c2740",
        mist: "#94a3b8",
        fog: "#c7d2e3",
        paper: "#eaf0fb",
        cyan: {
          DEFAULT: "#4fd8e0",
          soft: "#7ce8ee",
        },
        violet: {
          DEFAULT: "#8b7cf6",
          soft: "#b3a8fb",
        },
        amber: {
          DEFAULT: "#f0b45e",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        accent: ["var(--font-accent)", "sans-serif"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, #050912 85%), repeating-linear-gradient(0deg, rgba(79,216,224,0.06) 0, rgba(79,216,224,0.06) 1px, transparent 1px, transparent 64px), repeating-linear-gradient(90deg, rgba(79,216,224,0.06) 0, rgba(79,216,224,0.06) 1px, transparent 1px, transparent 64px)",
        "radial-glow":
          "radial-gradient(60% 60% at 50% 0%, rgba(139,124,246,0.20) 0%, rgba(5,9,18,0) 70%)",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
      },
      animation: {
        scan: "scan 2.4s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
};
export default config;
