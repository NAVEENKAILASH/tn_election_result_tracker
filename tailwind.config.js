/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#EFF6FF',
          100: '#DBEAFE',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          900: '#1E3A8A',
        },
        dmk:    '#DC2626',
        aiadmk: '#16A34A',
        tvk:    '#D97706',
        bjp:    '#EA580C',
        inc:    '#2563EB',
        ntk:    '#7C3AED',
        pmk:    '#0D9488',
        ind:    '#6B7280',
      },
      fontFamily: {
        sans:    ['Inter', 'Noto Sans Tamil', 'system-ui', 'sans-serif'],
        tamil:   ['Noto Sans Tamil', 'sans-serif'],
        display: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        card:  '0 1px 3px 0 rgba(0,0,0,0.07), 0 1px 2px -1px rgba(0,0,0,0.07)',
        hover: '0 4px 12px 0 rgba(0,0,0,0.10)',
        modal: '0 20px 60px -10px rgba(0,0,0,0.20)',
      },
      animation: {
        'pulse-slow': 'pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite',
        'fade-in':    'fadeIn 0.3s ease-out',
        'slide-up':   'slideUp 0.3s ease-out',
        shimmer:      'shimmer 1.8s infinite linear',
        ticker:       'ticker 40s linear infinite',
      },
      keyframes: {
        fadeIn:  { from: { opacity: '0' },                              to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        shimmer: {
          '0%':   { backgroundPosition: '-600px 0' },
          '100%': { backgroundPosition:  '600px 0' },
        },
        ticker: {
          '0%':   { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
    },
  },
  plugins: [],
}
