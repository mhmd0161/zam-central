import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      colors: {
        brand: {
          DEFAULT: "#111827",
          accent: "#E11D48",
          muted: "#6B7280",
        },
      },
      boxShadow: {
        soft: "0 4px 24px -8px rgba(0,0,0,0.08)",
        card: "0 8px 30px -10px rgba(0,0,0,0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
