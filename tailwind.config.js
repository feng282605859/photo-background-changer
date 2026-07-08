/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        void: "#0B0C0F",
        surface: "#16181D",
        borderline: "#272A33",
        amber: {
          DEFAULT: "#D4A017",
          dark: "#B0850E",
          light: "#F0C040",
        },
        emerald: {
          DEFAULT: "#34D399",
          dark: "#059669",
        },
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
