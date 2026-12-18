import type { Config } from "tailwindcss";
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./config/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // warm graphite ramp for a paper-and-copper instrument
        paper: "#f7f5f2",
        surface: "#ffffff",
        raised: "#f1eeea",
        line: "#e7e2db",
        ink: {
          900: "#1b1917",
          700: "#3f3b36",
          600: "#57524b",
          500: "#6f6a62",
          400: "#948d84",
        },
        brand: {
          50: "#f5f3ff",
          100: "#ede9fe",
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
        },
        accent: {
          500: "#f97316",
        },
        up: "#16a34a",
        down: "#dc2626",
        copper: {
          DEFAULT: "#b45309",
          dark: "#8f4207",
          soft: "#fbf1e6",
          line: "#f0dcc6",
        },
        positive: "#15803d",
        negative: "#b91c1c",
      },
      fontFamily: { sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"] },
      boxShadow: {
        card: "0 1px 2px rgba(27,25,23,0.04)",
        float: "0 8px 24px rgba(27,25,23,0.08)",
      },
      keyframes: {
        fadeUp: { "0%": { opacity: "0", transform: "translateY(6px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
      },
      animation: { fadeUp: "fadeUp .4s cubic-bezier(.22,1,.36,1) both" },
    },
  },
  plugins: [],
};
export default config;
