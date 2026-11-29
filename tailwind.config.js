/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        aqi: {
          good: '#10b981',       // 0-50 (Green)
          moderate: '#f59e0b',   // 51-100 (Amber/Yellow)
          sensitive: '#f97316',  // 101-150 (Orange)
          unhealthy: '#ef4444',  // 151-200 (Red)
          veryunhealthy: '#8b5cf6', // 201-300 (Purple)
          hazardous: '#881337',  // 301+ (Maroon/Dark Red)
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
