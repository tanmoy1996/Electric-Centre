/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0F2747',
        gold: '#D4A017',
        light: '#F4F6F8',
        steel: '#5B6576',
        ink: '#111827',
        carbon: '#07111F',
        midnight: '#0B1628',
        panel: '#12233D',
        mist: '#AAB6C7',
        line: '#20324D',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['Sora', 'sans-serif'],
      },
      boxShadow: {
        panel: '0 20px 50px rgba(15, 39, 71, 0.10)',
        glow: '0 24px 70px rgba(3, 10, 20, 0.45)',
      },
      backgroundImage: {
        blueprint:
          'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
        halo:
          'radial-gradient(circle at top, rgba(212, 160, 23, 0.35), transparent 28%), radial-gradient(circle at bottom right, rgba(15, 39, 71, 0.20), transparent 32%)',
        gridline:
          'linear-gradient(rgba(170, 182, 199, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(170, 182, 199, 0.08) 1px, transparent 1px)',
      },
      backgroundSize: {
        blueprint: '36px 36px',
        gridline: '42px 42px',
      },
    },
  },
  plugins: [],
};
