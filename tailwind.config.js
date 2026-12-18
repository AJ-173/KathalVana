/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#205B3B', dark: '#18452C' },
        harvest: '#F4D66D',
        cream: '#FFF8E8',
        charcoal: '#292929',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        pop: { from: { opacity: '0', transform: 'translateY(12px) scale(.98)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: { 'fade-in': 'fadeIn .2s ease-out', pop: 'pop .25s ease-out' },
    },
  },
  plugins: [],
};
