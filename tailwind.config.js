/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#071233',
          800: '#0b2447'
        },
        gold: {
          400: '#D4AF37',
          500: '#C79A2F'
        }
      }
    }
  },
  plugins: [],
}
