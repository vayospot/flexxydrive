/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter"],
      },
      colors: {
        background: "#0A0A0A",

        brand: "#6600CC",
        "brand-light": "#8A33FF",

        "text-primary": "#FFFFFF",
        "text-secondary": "rgba(235, 235, 245, 0.6)",
        "text-tertiary": "rgba(235, 235, 245, 0.3)",

        success: "#32D74B",
        danger: "#FF453A",
        warning: "#FF9F0A",
      },
    },
  },
  plugins: [],
};
