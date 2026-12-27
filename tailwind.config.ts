import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--bg-primary)",
        stone: "var(--bg-secondary)",
        surface: "var(--bg-surface)",
        nav: "var(--bg-nav)",
        ink: "var(--bg-ink-band)",
        "ink-surface": "var(--bg-ink-surface)",
        primary: "var(--text-primary)",
        secondary: "var(--text-secondary)",
        muted: "var(--text-muted)",
        "on-ink": "var(--text-on-ink)",
        "on-ink-muted": "var(--text-on-ink-muted)",
        cobalt: "var(--cobalt)",
        "cobalt-hover": "var(--cobalt-hover)",
        "cobalt-soft": "var(--cobalt-soft)",
        "cobalt-line": "var(--cobalt-border)",
        accent: "var(--accent)",
        "accent-hover": "var(--accent-hover)",
        "accent-fg": "var(--accent-fg)",
        "accent-soft": "var(--accent-soft)",
        "accent-line": "var(--accent-border)",
        emerald: "var(--emerald)",
        "emerald-soft": "var(--emerald-soft)",
        line: "var(--border-subtle)",
        "line-strong": "var(--border-strong)",
        "line-ink": "var(--border-on-ink)",
      },
      fontFamily: {
        serif: ["'Instrument Serif'", "Georgia", "Times New Roman", "serif"],
        jakarta: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
        poppins: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        inter: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
      },
      animation: {
        "spin-slow": "spin 24s linear infinite",
        "marquee": "atelier-marquee 44s linear infinite",
        "marquee-reverse": "atelier-marquee-rev 32s linear infinite",
      },
      boxShadow: {
        gallery: "var(--shadow-gallery)",
        "gallery-hover": "var(--shadow-gallery-hover)",
      },
    },
  },
  plugins: [],
};

export default config;
