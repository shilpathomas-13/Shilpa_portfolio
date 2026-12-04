/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F7F3EC',
        surface: '#FFFDF9',
        stone: '#EFE8DC',
        ink: {
          DEFAULT: '#231E1A',
          muted: '#5C5147',
          subtle: '#7B6F63',
        },
        terracotta: {
          DEFAULT: '#9E472A',
          dark: '#7F361E',
          soft: '#F4E5DF',
        },
        sage: {
          DEFAULT: '#465B46',
          soft: '#E7EDE6',
        },
        rule: '#DDD3C4',
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        editorial: '0 14px 36px -14px rgba(35, 30, 26, 0.09)',
        subtle: '0 4px 16px -6px rgba(35, 30, 26, 0.06)',
      },
    },
  },
  plugins: [],
};
