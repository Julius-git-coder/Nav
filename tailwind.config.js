/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx,html}", // adjust this to your project structure
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require("daisyui"), // add this if you use DaisyUI plugin
  ],
};
