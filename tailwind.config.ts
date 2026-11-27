import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1D2140',
        muted: '#5A5F7A',
        navy: '#2A2F86',
        pink: { DEFAULT: '#D02763', soft: '#FFE6EF', dark: '#9B1446' },
        sun: '#FFC93C',
        leaf: { DEFAULT: '#17803D', soft: '#DFF6E7', dark: '#0F5F2C' },
        sky: '#E3F0FF',
        mint: '#DDF7F3',
        lemon: '#FFF3CC',
        lilac: '#EEE8FF',
        peach: '#FFE9DC',
        haze: '#F7F5FC',
        line: '#E4E0F2',
      },
      fontFamily: {
        display: ['var(--font-display)', 'var(--font-gu)', 'var(--font-hi)', 'sans-serif'],
        sans: ['var(--font-body)', 'var(--font-gu)', 'var(--font-hi)', 'sans-serif'],
      },
      maxWidth: { site: '1440px' },
    },
  },
  plugins: [],
};
export default config;
