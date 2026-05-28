/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Synthwave purple backgrounds
        'synthpurple': {
          '950': '#0a0014',
          '900': '#1a0033',
          '800': '#2d0052',
          '700': '#3d1070',
        },
        // Neon accent colors
        'neon': {
          'pink': '#FF10F0',
          'cyan': '#00D9FF',
          'magenta': '#FF006E',
        },
      },
      textShadow: {
        'glow-pink': '0 0 10px #FF10F0, 0 0 20px #FF10F0',
        'glow-cyan': '0 0 10px #00D9FF, 0 0 20px #00D9FF',
        'glow-magenta': '0 0 10px #FF006E, 0 0 20px #FF006E',
      },
      boxShadow: {
        'glow-pink': '0 0 20px #FF10F0, 0 0 40px #FF10F0',
        'glow-cyan': '0 0 20px #00D9FF, 0 0 40px #00D9FF',
        'glow-magenta': '0 0 20px #FF006E, 0 0 40px #FF006E',
      },
    },
  },
  plugins: [],
};
