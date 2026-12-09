import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        midnight: '#07111F',
        'deep-navy': '#0B1F3A',
        'panel-blue': '#123F73',
        'royal-navy': '#123F73',
        royal: '#2563EB',
        electric: '#60A5FA',
        'sky-accent': '#60A5FA',
        ice: '#BFDBFE',
        'white-ink': '#F8FAFC',
        silver: '#94A3B8',
      },
      fontFamily: {
        sans: ['var(--font-inter)', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'Times New Roman', 'serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
