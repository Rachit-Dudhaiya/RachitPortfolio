/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#f3eee3',
          deep: '#f0e6d5',
        },
        linen: {
          soft: '#e7e0d5',
          alt: '#e7e3dc',
        },
        dust: {
          DEFAULT: '#e2ddd5',
          muted: '#e5e0d9',
        },
        desk: '#f3eee3',
        ink: {
          DEFAULT: '#181715',
        },
        pencil: '#656159',
        rule: '#e2ddd5',
        vermillion: '#B55436',
        accent: '#B55436',
        blueprint: '#2B4C8C',
      },
      fontFamily: {
        display: ['"Syne"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        hand: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        site: '1120px',
        book: '1180px',
      },
      borderRadius: {
        DEFAULT: '6px',
        input: '8px',
        card: '14px',
        pill: '9999px',
      },
      boxShadow: {
        desk: '0 20px 48px -16px rgba(24, 23, 21, 0.08)',
        page: '0 6px 24px -4px rgba(24, 23, 21, 0.06)',
        figure: '0 18px 40px -20px rgba(24, 23, 21, 0.14)',
      },
      transitionDuration: {
        micro: '140ms',
        standard: '240ms',
        nav: '420ms',
        entrance: '520ms',
        turn: '620ms',
        scene: '700ms',
      },
      transitionTimingFunction: {
        standard: 'cubic-bezier(0.2, 0, 0, 1)',
        entrance: 'cubic-bezier(0.16, 1, 0.3, 1)',
        turn: 'cubic-bezier(0.2, 0.75, 0.25, 1)',
      },
    },
  },
  plugins: [],
};
