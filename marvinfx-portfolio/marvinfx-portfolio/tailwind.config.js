module.exports = {
  content: ["./**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        'primary': '#2a2a2a',
        'secondary': '#ffd700',
      },
      backgroundImage: {
        'menu-gradient': 'linear-gradient(to right, #2a2a2a, #ffd700)',
      },
      backgroundColor: {
        'menu-overlay': 'rgba(42, 42, 42, 0.95)',
      }
    },
  },
  plugins: [],
}