/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: '#541321',
        burgundy: '#651B2B',
        gold: '#D6B66D',
        ivory: '#F8F3E9',
        cream: '#F4EBDD',
        charcoal: '#211A18',
      },
    },
  },
  plugins: [],
};
