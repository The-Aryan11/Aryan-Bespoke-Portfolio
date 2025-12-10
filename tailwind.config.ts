import type { Config } from "tailwindcss";

const config: Config = {
  // The line below is the most important fix:
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}", 
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#050505", 
        charcoal: "#0F0F0F", 
        gold: {
          400: "#D4AF37", 
          500: "#C5A028", 
          glow: "rgba(212, 175, 55, 0.15)", 
        },
        silver: "#A3A3A3",
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        serif: ["var(--font-playfair)"],
      },
      backgroundImage: {
        'luxury-gradient': 'linear-gradient(to right, #D4AF37, #F3E5AB, #D4AF37)',
      },
    },
  },
  plugins: [],
};
export default config;