/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#173D35",
        cream: "#FDFBF4",
        coral: "#FF725E",
        lime: "#C8ED69",
      },
      boxShadow: {
        card: "0 22px 60px rgba(23, 61, 53, 0.10)",
      },
    },
  },
  plugins: [],
};
