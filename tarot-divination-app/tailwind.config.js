module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'tarot-dark': '#0f0f23',
        'tarot-purple': '#1a1a2e',
        'tarot-blue': '#16213e',
        'tarot-gold': '#FFD700',
        'tarot-silver': '#b8c5d1',
      },
      fontFamily: {
        'poetic': ['Georgia', 'serif'],
        'modern': ['Inter', 'sans-serif'],
      },
      animation: {
        'card-flip': 'cardFlip 0.8s ease-in-out',
        'fade-in': 'fadeIn 1s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        cardFlip: {
          '0%': { transform: 'rotateY(180deg)' },
          '100%': { transform: 'rotateY(0deg)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
