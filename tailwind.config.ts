import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#05070B",
        panel: "#0A0D14",
        line: "#202532",
        muted: "#9BA3B4",
        accent: "#54B8FF",
        electric: "#55B8FF",
        "primary-400": "#54B8FF",
        "primary-500": "#3DA8F5",
        "primary-600": "#2A8AD4",
        "dark-700": "#1a2332",
        "dark-800": "#0d1520",
        "dark-900": "#050a0e",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Geist", "Inter", "sans-serif"],
        mono: ["var(--font-jetbrains)", "var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(84,183,255,.18), 0 24px 80px rgba(0,0,0,.35)",
        "glow-blue": "0 0 20px rgba(84,183,255,0.15)",
      },
      backgroundImage: {
        "accent-gradient": "linear-gradient(135deg, #54B8FF 0%, #8373FF 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
