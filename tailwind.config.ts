import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './apps/web/**/*.{ts,tsx}',
    './apps/admin/**/*.{ts,tsx}',
    './packages/ui/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#0D0D0D',
          gold: '#C9A84C',
          ivory: '#F5F0E8',
          rose: '#E8D5D0',
          sage: '#8BA888',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}

export default config
