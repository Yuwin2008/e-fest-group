/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        deep: "#030712",
        navy: { base: "#060B1A", surface: "#0B1528", card: "#0F1E38" },
        electro: {
          cyan: "#06B6D4",
          cyanL: "#22D3EE",
          emerald: "#10B981",
          gold: "#F59E0B",
          goldL: "#FBBF24",
          copper: "#FB923C",
        },
      },
      fontFamily: {
        display: ['"Cabinet Grotesk"', "Outfit", "system-ui", "sans-serif"],
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
