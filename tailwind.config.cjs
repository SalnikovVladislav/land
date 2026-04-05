/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#fbfcf8',
          surface: '#ffffff',
          surfaceAlt: '#f7f8f3',
          elevated: '#ffffff',
          line: '#f1e3d1',
          text: '#121212',
          muted: '#5f6257',
          accent: '#121212',
          accentSoft: '#2a2a2a',
          accentDark: '#000000',
          blue: '#ff9f1a',
          blueSoft: '#ffe4bf',
          blueDark: '#211406',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 24px rgba(18, 18, 18, 0.08)',
        glow: '0 22px 66px rgba(255, 159, 26, 0.24)',
        card: '0 10px 28px rgba(18, 18, 18, 0.12), 0 14px 38px rgba(18, 18, 18, 0.08)',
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

