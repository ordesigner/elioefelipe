/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brown: {
          50: '#FAF8F6',
          100: '#F5F0E9',
          200: '#E8DBC7',
          300: '#D5BDA0',
          400: '#C3A17A',
          500: '#AB8456',
          600: '#8D6A45',
          700: '#6F5035',
          800: '#513A25',
          900: '#352616',
        },
        gold: {
          50: '#FEF9E9',
          100: '#FDF2C7',
          200: '#FCE68F',
          300: '#FBDA57',
          400: '#FACE25',
          500: '#E2B308',
          600: '#B58F06',
          700: '#886B05',
          800: '#5C4803',
          900: '#2F2402',
        },
        black: {
          DEFAULT: '#121212',
          light: '#2A2A2A',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};