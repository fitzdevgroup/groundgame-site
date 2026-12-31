import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1A2535',
          light: '#243347',
        },
        ink: '#0D1520',
        paper: {
          DEFAULT: '#F7F4EF',
          2: '#EDE9E2',
          3: '#DDD8CF',
        },
        rule: {
          DEFAULT: '#C8C3B8',
          2: '#E4E0D8',
        },
        text: {
          DEFAULT: '#1A1714',
          2: '#4A4740',
          3: '#706D69',
        },
        leg: '#5B21B6',
        pipe: '#B45309',
        vol: '#1D4ED8',
        pac: '#047857',
        amber: '#D97706',
      },
      fontFamily: {
        display: ['"Crimson Pro"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
