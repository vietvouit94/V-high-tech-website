/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#F0F4FA',
          100: '#DCE6F2',
          200: '#B8CDE4',
          300: '#8AABCF',
          400: '#4F7FB0',
          500: '#2A5B8C',
          600: '#1A4470',
          700: '#112F53',
          800: '#0B1F3B',
          900: '#0A1628',
          950: '#060D18',
        },
        accent: {
          50: '#EEF5FF',
          100: '#D9E9FF',
          200: '#BBD7FF',
          300: '#8BBDFF',
          400: '#549AFF',
          500: '#2B7DFF',
          600: '#0B6CFF',
          700: '#0255D5',
          800: '#0A47A6',
          900: '#0D3D82',
        },
        teal: {
          400: '#2DD4BF',
          500: '#14B8A6',
          600: '#0D9488',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px rgba(10, 22, 40, 0.06), 0 12px 32px rgba(10, 22, 40, 0.06)',
        'card-hover': '0 4px 16px rgba(10, 22, 40, 0.1), 0 20px 48px rgba(11, 108, 255, 0.12)',
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
