/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
        },
        accent: {
          400: '#818cf8',
          500: '#6366f1',
        },
      },
    },
  },
  plugins: [],
}
