/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0a0a0f',
          2: '#12121a',
          3: '#1a1a25',
          light: '#3f3f46',
          lighter: '#71717a',
          faint: '#a1a1aa',
          fainter: '#d4d4d8',
        },
        paper: {
          DEFAULT: '#ffffff',
          2: '#f8f8fa',
          3: '#f0f0f3',
        },
        temp: {
          hot: '#ef4444',
          warm: '#f97316',
          cold: '#3b82f6',
          dead: '#6b7280',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans SC', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'scroll-pulse': 'scroll-pulse 2s ease-in-out infinite',
        'marquee': 'marquee-scroll 30s linear infinite',
        'testimonials': 'testimonials-scroll 40s linear infinite',
        'water-wave': 'water-wave 2s ease-in-out infinite',
        'steam-rise': 'steam-rise 1.5s ease-out infinite',
        'scratch-hint': 'scratch-hint-pulse 2s ease-in-out infinite',
        'reveal-fade': 'reveal-fade-in 0.6s ease',
      },
      keyframes: {
        'scroll-pulse': {
          '0%, 100%': { transform: 'scaleY(1)', opacity: '0.4' },
          '50%': { transform: 'scaleY(1.4)', opacity: '1' },
        },
        'marquee-scroll': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'testimonials-scroll': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'water-wave': {
          '0%, 100%': { transform: 'translateY(0) scaleX(1)' },
          '50%': { transform: 'translateY(-1px) scaleX(0.9)' },
        },
        'steam-rise': {
          '0%': { opacity: '0', transform: 'translateX(-50%) translateY(0) scaleY(0.5)' },
          '30%': { opacity: '0.6' },
          '100%': { opacity: '0', transform: 'translateX(-50%) translateY(-16px) scaleY(1.2)' },
        },
        'scratch-hint-pulse': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '0.9' },
        },
        'reveal-fade-in': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
