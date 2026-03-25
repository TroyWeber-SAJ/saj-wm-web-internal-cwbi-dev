/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/react-tailwindcss-datetimepicker/dist/react-tailwindcss-datetimepicker.js",
  ],
  theme: {
    extend: {
      colors: {
        buttonBlue: "#007bff",
      },
    },
  },
  // plugins: [
  //   require('@tailwindcss/forms'),
  // ],
};
