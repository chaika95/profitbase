/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#E53935',
          'red-dark': '#C62828',
          'red-light': '#FFEBEE',
        },
      },
    },
  },
  plugins: [],
}

