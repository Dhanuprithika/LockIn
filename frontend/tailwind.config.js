/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: {
          main: '#0B1011',
          sidebar: '#0D1314',
          card: '#131B1C',
          elevated: '#182324',
        },
        tealAccent: {
          DEFAULT: '#54D6C2',
          hover: '#42BFA8',
          secondary: '#2EAA9A',
          subtle: '#193A37',
        },
        textPrimary: '#F3F5F2',
        textSecondary: '#A7B3B0',
        textMuted: '#778582',
        borderMuted: '#293536',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
