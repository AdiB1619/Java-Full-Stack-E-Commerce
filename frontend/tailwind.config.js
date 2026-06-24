/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        amazon: {
          light: '#232F3E',
          DEFAULT: '#131921',
          orange: '#f90',
          yellow: '#febd69',
          bg: '#EAEDED',
          text: '#0F1111'
        }
      }
    },
  },
  plugins: [],
}
