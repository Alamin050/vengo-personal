/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}",
  ],

  theme: {
    extend: {
      colors: {
        // VENGO Color System
        primary: {
          purple: "#8B5CF6",   // usable as text-primary-purple, bg-primary-purple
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
