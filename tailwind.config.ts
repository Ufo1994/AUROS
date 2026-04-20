import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-base': '#0A0B0D',
        'bg-surface': '#111318',
        'bg-elevated': '#1A1D24',
        'text-primary': '#F0F2F5',
        'text-secondary': '#8B909A',
        'text-muted': '#4A4F5C',
        accent: {
          primary: '#00E5FF',
          secondary: '#7C3AED',
          success: '#10B981',
          warning: '#F59E0B',
          danger: '#EF4444',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
        xl: '24px',
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(0,229,255,0.15), 0 0 60px rgba(0,229,255,0.05)',
        'glow-indigo': '0 0 20px rgba(124,58,237,0.15), 0 0 60px rgba(124,58,237,0.05)',
      },
    },
  },
  plugins: [],
}

export default config
