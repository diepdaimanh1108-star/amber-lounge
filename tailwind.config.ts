import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          bg: '#0D0D0D',
          text: '#F3F2EE',
          gold: '#C8A86B',
          gray: '#A9A9A9',
        },
        element: {
          kim: '#F5F5F0',
          moc: '#2D5A4A',
          thuy: '#1A3A52',
          hoa: '#A83860',
          tho: '#B8860B',
        },
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(200, 168, 107, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(200, 168, 107, 0.6)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
