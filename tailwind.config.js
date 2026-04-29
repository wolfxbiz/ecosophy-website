/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        green: { DEFAULT: '#056839' },
        gold: { DEFAULT: '#E0B575' },
        dark: { DEFAULT: '#101010' },
        light: { DEFAULT: '#FCFEFF' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
      },
      maxWidth: {
        mobile: '430px',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 14s linear infinite',
      },
    },
  },
  plugins: [],
};
