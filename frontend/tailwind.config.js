/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F7F8FC',
        navy: {
          DEFAULT: '#20243A',
          light: '#2E3452',
          dark: '#171A2B',
          muted: '#636A84',
        },
        primary: {
          DEFAULT: '#7566E8',
          hover: '#6353DF',
          light: '#EAE7FB',
          subtle: '#F2F0FD',
        },
        mutedGreen: {
          DEFAULT: '#10B981',
          light: '#E6F7F0',
          dark: '#059669',
        },
        lavender: {
          DEFAULT: '#EAE7FB',
          subtle: '#F4F2FD',
        },
        cardBorder: '#EAEDF5',
      },
      boxShadow: {
        card: '0 2px 10px rgba(32, 36, 58, 0.03), 0 1px 3px rgba(32, 36, 58, 0.02)',
        'card-hover': '0 8px 24px rgba(32, 36, 58, 0.06), 0 2px 6px rgba(32, 36, 58, 0.03)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
