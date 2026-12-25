const colors = require('tailwindcss/colors');

module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: { colors: { gray: colors.slate, warmgray: colors.neutral } },
  },
  plugins: [require('@tailwindcss/typography')],
};
