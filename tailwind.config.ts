import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FAF8F5",
        foreground: "#1E1E1E",
        editorial: {
          ivory: "#FAF8F5",
          charcoal: "#1E1E1E",
          graphite: "#5A5A5A",
          cream: "#F4F0EA",
          olive: "#5F634F",
          terracotta: "#C25D42",
          warmBlack: "#121210",
          softWhite: "#FDFBF7",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        serif: ["var(--font-playfair)", "serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      backgroundImage: {
        "editorial-grid": "linear-gradient(to right, rgba(30, 30, 30, 0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 30, 30, 0.02) 1px, transparent 1px)",
      },
      backgroundSize: {
        "editorial-grid-size": "50px 50px",
      },
      animation: {
        "fade-in": "fadeIn 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "image-reveal": "imageReveal 1.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(15px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        imageReveal: {
          "0%": { transform: "scale(1.1)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
