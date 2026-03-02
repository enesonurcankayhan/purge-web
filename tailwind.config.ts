import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        orange: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#FF6B35',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        dark: {
          bg: '#0a0a0a',
          surface: '#1a1a1a',
          text: '#e5e5e5',
        },
      },
      dropShadow: {
        '2xl': [
          '0 25px 50px rgba(0, 0, 0, 0.25)',
          '0 10px 25px rgba(0, 0, 0, 0.15)',
        ],
      },
    },
  },
  plugins: [],
}

export default config
