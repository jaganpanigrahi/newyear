/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Palatino Linotype"', 'Georgia', 'serif'],
        script: ['"Caveat"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        midnight: {
          950: '#080614',
          900: '#130D2E',
          800: '#1E1038',
        },
        rose: {
          silk: '#F472B6',
          petal: '#F9A8D4',
          blush: '#FB7185',
        },
        lavender: {
          dream: '#C084FC',
          mist: '#E9D5FF',
        },
        champagne: {
          gold: '#F5D08A',
          glow: '#FDE68A',
        },
        parchment: {
          light: '#FFF7F2',
          warm: '#FCEEE8',
          ink: '#2B193D',
        },
      },
      boxShadow: {
        glass: '0 24px 60px -20px rgba(4, 2, 14, 0.72), inset 0 1px 0 rgba(255, 240, 248, 0.2)',
        glow: '0 0 40px -6px rgba(244, 114, 182, 0.42), 0 0 80px -16px rgba(253, 230, 138, 0.28)',
        gold: '0 10px 38px -10px rgba(245, 208, 138, 0.52), 0 0 24px -6px rgba(244, 114, 182, 0.35)',
        polaroid: '0 22px 50px -18px rgba(4, 2, 16, 0.78), 0 4px 16px rgba(0, 0, 0, 0.35)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'float-slower': 'floatSlower 9.5s ease-in-out infinite',
        'shimmer-line': 'shimmerLine 3.6s linear infinite',
        'heartbeat-soft': 'heartbeatSoft 2.4s ease-in-out infinite',
        'twinkle-soft': 'twinkleSoft 3.8s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(var(--float-rot, 0deg))' },
          '50%': { transform: 'translateY(-10px) rotate(calc(var(--float-rot, 0deg) + 1deg))' },
        },
        floatSlower: {
          '0%, 100%': { transform: 'translateY(0px) rotate(var(--float-rot, 0deg))' },
          '50%': { transform: 'translateY(-14px) rotate(calc(var(--float-rot, 0deg) - 1.2deg))' },
        },
        shimmerLine: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        heartbeatSoft: {
          '0%, 100%': { transform: 'scale(1)' },
          '14%': { transform: 'scale(1.07)' },
          '28%': { transform: 'scale(1)' },
          '42%': { transform: 'scale(1.045)' },
          '70%': { transform: 'scale(1)' },
        },
        twinkleSoft: {
          '0%, 100%': { opacity: '0.45', transform: 'scale(0.92)' },
          '50%': { opacity: '1', transform: 'scale(1.12)' },
        },
      },
    },
  },
  plugins: [],
};
