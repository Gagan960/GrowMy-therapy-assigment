import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'sage': {
          50: '#f6f8f6',
          100: '#eff3f0',
          200: '#dae6dd',
          300: '#c5d9ca',
          400: '#9abfa5',
          500: '#6fa580',
          600: '#568b66',
          700: '#447152',
          800: '#335741',
          900: '#263f30',
        },
        'sand': {
          50: '#faf8f5',
          100: '#f5efeb',
          200: '#e8ddd1',
          300: '#daccb7',
          400: '#c5ab83',
          500: '#b3944d',
          600: '#9d7d3c',
          700: '#87662e',
          800: '#704f24',
          900: '#59401b',
        },
        'olive': {
          50: '#f8f7f4',
          100: '#f1efe8',
          200: '#ddd9ce',
          300: '#c9c3b4',
          400: '#9fa799',
          500: '#758073',
          600: '#5f6a5d',
          700: '#4a544a',
          800: '#3a3e39',
          900: '#2d2e2d',
        },
        'cream': '#f9f7f4',
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-in': 'slideIn 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      maxWidth: {
        '7xl': '80rem',
      },
      lineHeight: {
        'tight': '1.2',
        'snug': '1.375',
      },
    },
  },
  plugins: [],
}
export default config
