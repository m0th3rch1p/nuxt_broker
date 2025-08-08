/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./nuxt.config.{js,ts}",
    "./app.vue",
  ],
  theme: {
    extend: {
      fontFamily: {
        nyt: ["Georgia", "serif"],
        sans: ["Helvetica Neue", "Arial", "sans-serif"],
      },
      colors: {
        "nyt-black": "#121212",
        "nyt-gray": "#666",
        "nyt-light": "#f5f5f5",
      },
      spacing: {
        18: "4.5rem",
        88: "22rem",
        100: "25rem",
        112: "28rem",
        128: "32rem",
      },
      screens: {
        xs: "475px",
        mobile: "640px", // Overriding sm to be more explicit
        tablet: "768px",
        desktop: "1280px",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
