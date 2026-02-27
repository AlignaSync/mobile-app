/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}"
  ],
  darkMode: 'class',
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#00b87c", // Emerald Green - keep this as it works
        error: "#e53e3e",
      },
      fontFamily: {
        sans: ['System'],
      }
    },
  },
  plugins: [],
}