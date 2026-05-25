/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          light: '#FCFBF9',
          DEFAULT: '#F9F9F8',
          dark: '#F3F2EE',
        },
        coral: {
          DEFAULT: '#E6523F',
          dark: '#CC3A28',
        },
        charcoal: {
          light: '#555555',
          DEFAULT: '#111111',
          dark: '#000000',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '-0.02em',
      }
    },
  },
  plugins: [],
}
