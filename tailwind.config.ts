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
        leg: '#3F5BA9',
        pipe: '#0F766E',
        vol: '#6B3F8F',
        pac: '#A32D5E',
        amber: '#D97706',
      },
      fontFamily: {
        display: ['"Open Sans Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Open Sans Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
