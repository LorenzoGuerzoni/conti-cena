/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fff5f2',
          100: '#ffe8e0',
          200: '#ffd4c7',
          300: '#ffb8a0',
          400: '#ff8f68',
          500: '#FF6B35', // Main primary
          600: '#f04d17',
          700: '#cc3c0f',
          800: '#a83310',
          900: '#8a2d14',
        },
        secondary: {
          50: '#f0f6fb',
          100: '#dfeaf5',
          200: '#c6daed',
          300: '#9fc3e2',
          400: '#72a4d4',
          500: '#5189c7',
          600: '#3d6fb8',
          700: '#335ca6',
          800: '#004E89', // Main secondary
          900: '#2a426f',
        },
        success: '#06D6A0',
        warning: '#FFD23F',
        error: '#EF476F',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        'display': ['2rem', { lineHeight: '1.2', fontWeight: '700' }],
        'title': ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6', fontWeight: '400' }],
        'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
      },
      borderRadius: {
        'card': '12px',
      },
      boxShadow: {
        'card': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 4px 16px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
}
