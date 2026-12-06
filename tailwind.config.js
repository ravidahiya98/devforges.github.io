/** @type {import('tailwindcss').Config} */

// Keep in sync with SCROLL_MQ in src/components/stage/scrollMode.ts.
// Desktop-sized screens with motion allowed get the sideways "handscroll" layout;
// everything else stacks vertically.
const SCROLL_MQ =
  '(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        scroll: { raw: SCROLL_MQ },
      },
      colors: {
        washi: {
          DEFAULT: '#EFE6CF',
          light: '#F6F0DF',
          deep: '#E4D6B4',
        },
        ink: {
          DEFAULT: '#1E1B18',
          soft: '#4A443D',
          faint: '#8A8174',
        },
        vermilion: {
          DEFAULT: '#A8322D',
          dark: '#7E2420',
        },
        gold: {
          DEFAULT: '#B8924A',
          dark: '#8C6B2E',
        },
        wood: '#3B2418',
      },
      fontFamily: {
        display: ['"Permanent Marker"', 'cursive'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        deva: ['Kalam', '"Noto Sans Devanagari"', 'serif'],
      },
    },
  },
  plugins: [],
};
