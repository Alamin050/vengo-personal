/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        // VENGO Color System
        primary: {
          purple: "#8B5CF6",
          pink: "#EC4899",
        },
        background: {
          dark: "#0F0F1E",
          navy: "#1A1A2E",
          card: "#252538",
        },
        accent: {
          cyan: "#00D9FF",
          green: "#34D399",
        },
      },

      maxWidth: {
        mobile: "428px",
      },

      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },

  plugins: [],
};