/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Fraunces', 'Noto Serif Malayalam', 'Georgia', 'serif'],
        sans: ['Manrope', 'Noto Sans Malayalam', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#073b3a',
          soft: '#0d504d',
          lighter: '#176a65',
        },
        ivory: {
          DEFAULT: '#fffaf0',
          dim: '#f3ead8',
        },
        bronze: {
          light: '#ffb38a',
          DEFAULT: '#f26b4b',
          dark: '#bd402c',
        },
        clay: '#b44f38',
        turmeric: '#f3b63f',
      },
      letterSpacing: {
        widest2: '0.2em',
      },
      boxShadow: {
        soft: '0 24px 70px rgba(7, 59, 58, 0.14)',
        coral: '0 18px 50px rgba(242, 107, 75, 0.24)',
      },
    },
  },
  plugins: [],
};
