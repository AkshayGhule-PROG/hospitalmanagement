/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        brand: {
          50:  '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        surface: {
          900: '#030712',
          800: '#0d1117',
          700: '#0f172a',
          600: '#111827',
          500: '#1e293b',
          400: '#253047',
          300: '#334155',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'mesh-gradient': 'radial-gradient(at 40% 20%, hsla(210,100%,56%,0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(253,93%,63%,0.12) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(190,86%,48%,0.1) 0px, transparent 50%), radial-gradient(at 80% 50%, hsla(340,90%,61%,0.08) 0px, transparent 50%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient-x': 'gradientX 8s ease infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 20s linear infinite',
        'border-glow': 'borderGlow 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        gradientX: {
          '0%, 100%': { 'background-size': '200% 200%', 'background-position': 'left center' },
          '50%': { 'background-size': '200% 200%', 'background-position': 'right center' },
        },
        shimmer: {
          '0%': { 'background-position': '-200% 0' },
          '100%': { 'background-position': '200% 0' },
        },
        borderGlow: {
          '0%, 100%': { 'box-shadow': '0 0 20px rgba(14,165,233,0.2)' },
          '50%': { 'box-shadow': '0 0 40px rgba(99,102,241,0.35)' },
        },
      },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(14,165,233,0.2)',
        'glow': '0 0 30px rgba(14,165,233,0.3)',
        'glow-lg': '0 0 60px rgba(14,165,233,0.4)',
        'glow-indigo': '0 0 30px rgba(99,102,241,0.3)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 12px 48px rgba(0,0,0,0.6)',
      },
    },
  },
  plugins: [],
}
