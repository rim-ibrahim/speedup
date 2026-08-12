/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        noir: {
          DEFAULT: '#0B0B0B',
          soft: '#141414',
          800: '#1C1C1C',
          700: '#262626',
        },
        gold: {
          DEFAULT: '#C9A227',
          light: '#E5C76B',
          dark: '#9C7C18',
        },
        cream: {
          DEFAULT: '#F5F2EC',
          dark: '#E8E2D6',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      letterSpacing: {
        luxe: '0.25em',
      },
      boxShadow: {
        gold: '0 0 0 1px rgba(201,162,39,0.4)',
        card: '0 18px 40px -20px rgba(0,0,0,0.55)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
}
