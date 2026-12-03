/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        romantic: {
          50: '#fff5f7',
          100: '#ffe8ed',
          200: '#ffd1dc',
          300: '#fba5b8',
          400: '#f66d8e',
          500: '#ec3e69',
          600: '#d81e4b',
          700: '#b5143b',
          800: '#961434',
          900: '#7f1530',
        },
        roseGold: {
          100: '#fbf0eb',
          200: '#f7ded2',
          300: '#ecc1ad',
          400: '#dea187',
          500: '#c97a5b',
          600: '#b05e41',
        },
        champagne: {
          50: '#fdfbf7',
          100: '#f9f5ed',
          200: '#f2e8d5',
          300: '#e7d5b3',
          400: '#d9bd8d',
          500: '#c59d60',
        },
        rose: {
          50: '#fff0f6',
          100: '#ffdeeb',
          200: '#fcc2d7',
          300: '#faa2c1',
          400: '#f06595',
          500: '#d6336c',
          600: '#be1e5a',
          700: '#a01650',
          800: '#7f1244',
          900: '#5c0e33',
          950: '#3f0722',
        },
        pink: {
          50: '#fdf2fa',
          100: '#fce7f6',
          200: '#fbcfec',
          300: '#f6a5d8',
          400: '#ee6fc0',
          500: '#db3aa6',
          600: '#c02088',
          700: '#9d1a6f',
          800: '#7f175b',
          900: '#5e1243',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
        script: ['"Dancing Script"', 'cursive'],
        handwriting: ['"Caveat"', 'cursive'],
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2.5s infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
