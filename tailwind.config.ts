import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        base: {
          deepNavy: '#0a192f',
        },
        neon: {
          blue: '#38bdf8',
          violet: '#8b5cf6',
          green: '#22c55e',
          pink: '#ec4899',
          red: '#ef4444',
        },
        glass: {
          bg: 'rgba(255,255,255,0.08)',
          border: 'rgba(148,163,184,0.3)',
        },
      },
      backdropBlur: {
        glass: '20px',
      },
      boxShadow: {
        glow: '0 0 30px rgba(56, 189, 248, 0.25)',
        card: '0 10px 40px rgba(10, 25, 47, 0.55)',
      },
      backgroundImage: {
        'ambient-radial': 'radial-gradient(circle at 20% 20%, rgba(56,189,248,0.15), transparent 35%), radial-gradient(circle at 80% 0%, rgba(139,92,246,0.18), transparent 30%), radial-gradient(circle at 50% 100%, rgba(236,72,153,0.1), transparent 35%)',
      },
    },
  },
  plugins: [],
};

export default config;
