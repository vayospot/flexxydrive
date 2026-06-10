/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter"],
      },
      colors: {
        background: "#0B0F14",
        brand: "#6600CC",
        brandLight: "#8A33FF",

        textPrimary: "#FFFFFF",
        textSecondary: "#94A3B8",
        textTertiary: "#475569",

        success: "#10B981",
        danger: "#EF4444",
        warning: "#F59E0B",

        surfaceElevated: "#FFFFFF0F",

        mapLand: "#1E293B",
        mapWater: "#0F1A2E",
        mapRoad: "#3A4556",
        mapHighway: "#4F5D6B",
        mapRoadBorder: "#2D3748",
        mapPark: "#1A2535",
        mapTextPrimary: "#E2E8F0",
        mapTextSecondary: "#94A3B8",
        mapTextTertiary: "#64748B",
      },
    },
  },
  plugins: [],
};
