/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#0D3B2A",
        leaf: "#69B36A",
        sage: "#A8C5A2",
        ivory: "#FAF7F1",
        oat: "#E8DDCB",
        sand: "#D7C7AA",
        ink: "#1C1C1E",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        display: ["New York", "Iowan Old Style", "Georgia", "ui-serif", "serif"],
      },
      boxShadow: {
        soft: "0 24px 70px rgba(13, 59, 42, 0.11)",
        card: "0 18px 42px rgba(28, 28, 30, 0.08)",
      },
    },
  },
  plugins: [],
};
