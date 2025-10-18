import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './pages/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B0B0F',
        surface: {
          DEFAULT: '#16181D',
          muted: '#252833',
        },
        primary: {
          DEFAULT: '#FF7A00',
          foreground: '#0B0B0F',
        },
        teal: {
          DEFAULT: '#00E0B8',
        },
        border: '#2A2F3A',
        text: '#F2F3F5',
      },
      boxShadow: {
        card: '0 8px 30px -12px rgba(0,0,0,0.35)'
      }
    },
  },
  plugins: [],
};
export default config;
