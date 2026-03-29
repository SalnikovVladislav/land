/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#f4f0e8',
          surface: '#fbf8f2',
          elevated: '#f1ece2',
          line: '#d8cebd',
          text: '#2f342a',
          muted: '#6f7665',
          accent: '#b68b49',
          accentSoft: '#cba86f',
          moss: '#7f9470',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      boxShadow: {
        glow: '0 16px 48px rgba(182, 139, 73, 0.22)',
        card: '0 12px 30px rgba(85, 74, 53, 0.14)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.25' },
          '50%': { opacity: '0.6' },
        },
      },
      animation: {
        rise: 'rise 0.7s ease-out both',
        shimmer: 'shimmer 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
