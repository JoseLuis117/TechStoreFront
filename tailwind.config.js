/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens:{
        'xs':'480px'
      },
      keyframes: {
        translateT: {
          '0%': { transform: 'translateY(-40%)', opacity:0 }, // Desde la parte superior
          '100%': { transform: 'translateY(0)', opacity:1 },    // Posición original
        },
        translateB: {
          '0%': { transform: 'translateY(40%)', opacity: 0 },   // Desde la parte inferior
          '100%': { transform: 'translateY(0)', opacity: 1 },    // Posición original
        },
        translateL: {
          '0%': { transform: 'translateX(-40%)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 }
        },
        translateR: {
          '0%': { transform: 'translateX(40%)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 }
        },
        fade:{
          '0%': {  opacity:0 }, 
          '100%': { opacity:1 },
        },
        hiddenTranslateL:{
          '0%': { transform: 'translateX(0)', opacity: 1},
          '100%': { transform: 'translateX(40%)', opacity: 0, visibility: 'hidden' }
        }
      },
      animation: {
        'translate-t-c': 'translateT 0.5s ease-out',
        'translate-b-c': 'translateB 0.5s ease-out',
        'translate-l-c': 'translateL 0.5s ease-out',
        'translate-r-c': 'translateR 0.5s ease-out',
        'hidden-r':'hiddenTranslateL 1s ease-out forwards',
        'fade':'fade 0.5s ease-out'
      },
    },
  },
  plugins: [],
}

