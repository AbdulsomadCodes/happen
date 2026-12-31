/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: "#6A12DA",
        lime: "#AEE81A",
        night: "#0B0812",
        tabbar: "#22103F",
        danger: "#C62828",

        // These change with the theme. Values are set in src/app/_layout.tsx
        surface: "rgb(var(--surface) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        hairline: "rgb(var(--hairline) / <alpha-value>)",
        field: "rgb(var(--field) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        tint: "rgb(var(--tint) / <alpha-value>)",
      },
      fontFamily: {
        inter: ["Inter_400Regular"],
        "inter-medium": ["Inter_500Medium"],
        "inter-semibold": ["Inter_600SemiBold"],
        "inter-bold": ["Inter_700Bold"],
      },
    },
  },
  plugins: [],
};