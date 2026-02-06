/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'yin': {
          'bg': '#0a0a0b',
          'card': '#141416',
          'border': '#2a2a2c',
          'primary': '#8b0000',
          'accent': '#c41e3a',
          'gold': '#d4af37',
          'paper': '#f5f5dc',
          'ink': '#1a1a1a',
          'shadow': '#0d0d0d',
          'mist': 'rgba(139, 0, 0, 0.1)',
        }
      },
      fontFamily: {
        'horror': ['Noto Serif SC', 'serif'],
        'chinese': ['Noto Sans SC', 'sans-serif'],
      },
      animation: {
        'flicker': 'flicker 3s infinite',
        'float': 'float 6s ease-in-out infinite',
        'shake': 'shake 0.5s ease-in-out',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'smoke': 'smoke 8s ease-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.8 },
          '52%': { opacity: 0.3 },
          '54%': { opacity: 0.9 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '75%': { transform: 'translateX(5px)' },
        },
        smoke: {
          '0%': { opacity: 0, transform: 'translateY(0) scale(1)' },
          '50%': { opacity: 0.5 },
          '100%': { opacity: 0, transform: 'translateY(-100px) scale(2)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #8b0000' },
          '100%': { boxShadow: '0 0 20px #c41e3a, 0 0 40px #8b0000' },
        },
      },
      backgroundImage: {
        'paper-texture': "url('data:image/svg+xml,%3Csvg viewBox=%220 0 400 400%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.03%22/%3E%3C/svg%3E')",
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
