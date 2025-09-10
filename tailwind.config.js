/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'resolution-blue': '#0021E8',
        'new-car': '#1635FF',
        'slate-gray': '#6A6B6E',
        'lavender-gray': '#C6CAD6',
        'chinese-black': '#171717',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(0, 33, 232, 0.5)' },
          '100%': { boxShadow: '0 0 40px rgba(22, 53, 255, 0.8)' },
        },
      },
    },
  },
  plugins: [],
};