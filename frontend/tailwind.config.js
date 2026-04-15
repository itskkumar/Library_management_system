/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        library: {
          dark: '#1a1a2e',
          'deep-blue': '#0f3460',
          accent: '#d4af37',
          wood: '#5d4037',
          'light-bg': '#f5f1e8',
          'text-dark': '#2c2c2c',
        },
      },
      backgroundImage: {
        'library-gradient': 'linear-gradient(135deg, #1a1a2e 0%, #0f3460 50%, #16213e 100%)',
        'book-spine': 'linear-gradient(135deg, #d4af37 0%, #c9a961 25%, #8b7355 75%, #5d4037 100%)',
        'amber-gradient': 'linear-gradient(135deg, #d4af37, #ffd700)',
      },
      boxShadow: {
        'library': '0 8px 32px 0 rgba(212, 175, 55, 0.1)',
        'library-lg': '0 12px 48px 0 rgba(212, 175, 55, 0.2)',
        'book': 'inset 2px 2px 5px rgba(0, 0, 0, 0.3), 4px 8px 20px rgba(0, 0, 0, 0.4), 0 0 20px rgba(212, 175, 55, 0.2)',
      },
      animation: {
        shimmer: 'shimmer 3s infinite',
        'fade-in': 'fadeIn 0.5s ease',
        'fade-in-up': 'fadeInUp 0.5s ease',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '50%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        fadeInUp: {
          from: {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
