import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--bg-primary)",
        surface: "var(--bg-secondary)",
        primary: "var(--text-primary)",
        secondary: "var(--text-secondary)",
        muted: "var(--text-muted)",
        accent: "var(--accent)",
        "accent-hover": "var(--accent-hover)",
        cobalt: "var(--cobalt)",
        subtle: "var(--border-subtle)",
      },
      fontFamily: {
        jakarta: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        poppins: ["'Poppins'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
        inter: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "fade-in-up": "fadeInUp 0.6s ease-out",
        "spin-slow": "spin 18s linear infinite",
        "marquee": "marquee 38s linear infinite",
        "marquee-reverse": "marqueeReverse 30s linear infinite",
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "pulse-ring": "pulseRing 2.2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeReverse: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.8)", opacity: "0.75" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
      },
      boxShadow: {
        "glow-accent": "0 0 28px rgba(255, 122, 48, 0.32)",
        "glow-cobalt": "0 0 36px rgba(29, 78, 216, 0.28)",
        "studio": "var(--shadow-elevated)",
      },
    },
  },
  plugins: [],
};

export default config;
