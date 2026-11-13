export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0a0d14',
          850: '#0d111a',
          800: '#111622',
          700: '#182030',
          600: '#222d42',
        },
        brand: {
          blue: '#1d4ed8',
          accent: '#2563eb',
          cyan: '#38bdf8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
