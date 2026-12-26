/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#14263D",
        deepblue: "#203E5C",
        gold: "#C5A66A",
        ivory: "#F8F7F3",
        slate: "#647184",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 14px 36px -14px rgba(20, 38, 61, 0.14)",
        card: "0 24px 56px -20px rgba(20, 38, 61, 0.22)",
      },
    },
  },
  plugins: [],
};