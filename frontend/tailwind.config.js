/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0A0A0A',
        card: '#141414',
        border: '#222222',
        text: '#F5F5F5',
        muted: '#9CA3AF',
        teal: {
          DEFAULT: '#14B8A6',
          hover: '#2DD4BF',
          soft: 'rgba(20, 184, 166, 0.12)',
        },
        amber: {
          muted: '#D4A24C',
          soft: 'rgba(212, 162, 76, 0.15)',
        }
      },
      borderRadius: {
        card: '12px',
        btn: '10px',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
