/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#040506',
        'navy-light': '#121416',
        'navy-card': '#171A1D',
        cyan: { DEFAULT: '#F5F7FA', dim: '#CBD5E1' },
        violet: { DEFAULT: '#E5E7EB', light: '#FFFFFF' },
        slate: { DEFAULT: '#A8A8A8', light: '#ECECEC' },
        snow: '#FFFFFF',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'blink': 'blink 1s step-end infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        blink: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0 } },
        fadeInUp: { from: { opacity: 0, transform: 'translateY(24px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        glowPulse: { '0%,100%': { boxShadow: '0 0 20px rgba(0,212,255,0.15)' }, '50%': { boxShadow: '0 0 40px rgba(0,212,255,0.35)' } },
      },
    },
  },
  plugins: [],
}
