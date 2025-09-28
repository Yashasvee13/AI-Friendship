/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coral: '#FFB758',
        'light-blue': '#A4DADD',
        'soft-yellow': '#FFF7DC',
        'pale-green': '#B8E6B8',
        'soft-pink': '#F19CBB',
        cream: '#FDF6EE',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
