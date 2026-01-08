/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'bambinos-blue': '#1E40AF',
        'bambinos-blue-light': '#EFF6FF',
        'bambinos-blue-dark': '#1E3A8A',
        'bambinos-navy': '#0F172A',
        'bambinos-red': '#EF4444',
        'bambinos-red-dark': '#DC2626',
        'bambinos-yellow': '#FEF3C7',
        'bambinos-yellow-accent': '#FCD34D',
        'orange': {
          500: '#F97316',
          600: '#EA580C',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

