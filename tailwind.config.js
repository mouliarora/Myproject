/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Core CampusHub Pastel Palette
        cream: {
          DEFAULT: '#F8F3EA',
          50: '#FDFBF7',
          100: '#F8F3EA',
          200: '#F1E8D8',
          300: '#E5D8C2',
          400: '#D4C2A5',
        },
        lavender: {
          DEFAULT: '#D9C7F5',
          soft: '#EDE4FC',
          mid: '#C4AAED',
          deep: '#6C5299',
        },
        peach: {
          DEFAULT: '#F5B6A6',
          soft: '#FCE0D8',
          mid: '#EC9B86',
          deep: '#A34F3B',
        },
        sage: {
          DEFAULT: '#B9D7C0',
          soft: '#DFEFE3',
          mid: '#96C2A1',
          deep: '#3E6E4B',
        },
        butter: {
          DEFAULT: '#F2D58A',
          soft: '#FAF0CF',
          mid: '#E7BF5B',
          deep: '#856218',
        },
        rose: {
          dusty: '#E9A9C0',
          soft: '#F7DFEA',
          mid: '#DC8AA9',
          deep: '#8C3F5F',
        },
        // Warm Editorial Neutrals (espresso & umber — no blue or pure black)
        ink: {
          DEFAULT: '#342A26',
          soft: '#5A4D46',
          muted: '#82736B',
          faint: '#ABA099',
          line: '#E6DDD0',
          lineStrong: '#D7CBB9',
        },
        surface: {
          DEFAULT: '#FFFDF9',
          warm: '#FBF7F0',
          tint: '#F3ECE0',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        '2xl': '1.125rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 2px 10px -2px rgba(74, 54, 42, 0.06), 0 1px 3px rgba(74, 54, 42, 0.04)',
        card: '0 8px 24px -10px rgba(74, 54, 42, 0.09), 0 1px 3px rgba(74, 54, 42, 0.04)',
        lifted: '0 16px 36px -12px rgba(74, 54, 42, 0.14), 0 4px 10px -2px rgba(74, 54, 42, 0.05)',
        insetSoft: 'inset 0 1px 2px rgba(74, 54, 42, 0.05)',
      },
      backgroundImage: {
        'paper-grain':
          'radial-gradient(rgba(90, 77, 70, 0.045) 1px, transparent 1px)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'float-slow': 'float-slow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
