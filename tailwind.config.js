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
        surface: "#F7F5FB",
        ink: "#13111C",
        tabbar: "#22103F",
        muted: "#5E5A74",
        line: "#8E89A6",
        hairline: "#E3DFEE",
        field: "#EFEDF6",
        danger: "#C62828",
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