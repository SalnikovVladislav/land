/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0f1410',
          surface: '#171f18',
          elevated: '#1f2a22',
          line: '#2f3b32',
          text: '#eef3ed',
          muted: '#a7b4a8',
          accent: '#c5a46d',
          accentSoft: '#dbc094',
          moss: '#7f946e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      boxShadow: {
        glow: '0 20px 70px rgba(197, 164, 109, 0.18)',
        card: '0 15px 35px rgba(0, 0, 0, 0.28)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.8' },
        },
      },
      animation: {
        rise: 'rise 0.7s ease-out both',
        shimmer: 'shimmer 3.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

