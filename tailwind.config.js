/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "system-ui", "sans-serif"],
        poppins: ["Poppins", "system-ui", "sans-serif"]
      },
      colors: {
        brandPink: "#e9a6c1",
        blush: "#ffe6f1"
      }
    },
  },
  plugins: [],
}
