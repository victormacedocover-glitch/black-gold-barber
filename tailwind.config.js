/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0A0A0A',
          light: '#121212',
          card: '#161616',
          border: '#262626',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E8C96A',
          dark: '#AA8C2C',
          muted: 'rgba(212, 175, 55, 0.15)',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
