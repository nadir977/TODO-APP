/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // React project ke liye
  ],
  theme: {
    extend: {}, // yahan aap custom colors, fonts, spacing add kar sakte ho
  },
  plugins: [], // yahan plugins add ho sakte hain
}
