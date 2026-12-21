/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0B0B',
        surface: '#141414',
        elevated: '#1B1B1B',
        card: '#181818',
        accent: 'var(--accent)',
        'accent-hover': 'var(--accent-hover)',
        'accent-soft': 'var(--accent-soft)',
        'accent-glow': 'var(--accent-glow)',
        'off-white': '#F2F2F2',
        muted: '#A3A3A3',
      },
      fontFamily: {
        display: ['"Bebas Neue"', '"Inter Tight"', 'system-ui', 'sans-serif'],
        sans: ['"Inter Tight"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        card: '6px',
      },
      boxShadow: {
        card: '0 10px 28px -12px rgba(0, 0, 0, 0.85)',
        'card-hover': '0 20px 44px -12px rgba(0, 0, 0, 0.95), 0 0 0 1px var(--accent-soft)',
      },
    },
  },
  plugins: [],
};
