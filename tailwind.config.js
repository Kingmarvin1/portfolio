// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [ "./**/*.{html,js}"],
//   theme: {
//     extend: {
//       colors: {
//         primary: '#2a2a2a',
//         secondary: '#ffd700',
//         // light: '#f5f5f5',
//       },
//       animation: {
//         'fade-in-down': 'fadeInDown 1s ease-out',
//         'fade-in-up': 'fadeInUp 1s ease-out',
//         'fade-in': 'fadeIn 1s ease-out',
//       },
//       keyframes: {
//         fadeInDown: {
//           '0%': { opacity: '0', transform: 'translateY(-30px)' },
//           '100%': { opacity: '1', transform: 'translateY(0)' },
//         },
//         fadeInUp: {
//           '0%': { opacity: '0', transform: 'translateY(30px)' },
//           '100%': { opacity: '1', transform: 'translateY(0)' },
//         },
//         fadeIn: {
//           '0%': { opacity: '0' },
//           '100%': { opacity: '1' },
//         },
//       },
//     },
//   },
//   plugins: [],
// }

module.exports = {
  content: ["./**/*.{html,js}"],
  theme: {
    extend: {
      // ...existing theme config...
      animation: {
                'slide-in': 'slideIn 0.5s ease-out',
                'slide-out': 'slideOut 0.5s ease-out',
            },
            keyframes: {
                slideIn: {
                    '0%': { transform: 'translateY(-100%)' },
                    '100%': { transform: 'translateY(0)' },
                },
                slideOut: {
                    '0%': { transform: 'translateY(0)' },
                    '100%': { transform: 'translateY(-100%)' },
                },
            },
        animation: {
        'underline-slide': 'underline-slide 0.3s ease forwards',
      },
      keyframes: {
        'underline-slide': {
          '0%': { 
            transform: 'scaleX(0)',
            transformOrigin: '50% 50%'
          },
          '100%': { 
            transform: 'scaleX(1)',
            transformOrigin: '50% 50%'
          },
        },
      },
      backgroundSize: {
        'auto': 'auto',
        'cover': 'cover',
        'contain': 'contain',
      },
      backgroundPosition: {
        'center-safe': '50% 50%',
      },
      height: {
        'screen-safe': ['100vh', '100dvh'],
      },
    },
  },
  plugins: [],
}

