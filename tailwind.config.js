export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'chile-red': '#C11B17',
      },
      keyframes: {
        fireGlow: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.7', filter: 'blur(10px)' },
          '50%': { transform: 'scale(1.05)', opacity: '1', filter: 'blur(15px)' },
        },
      },
      animation: {
        'fire-glow': 'fireGlow 2s ease-in-out infinite',
      },
      fontFamily: {
        'caveat': ['Caveat', 'cursive'],
      },
    },
  },
}