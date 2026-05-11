/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rr-navy': '#0A1A2F',
        'rr-blue': '#003366',
        'rr-light': '#0066CC',
        'rr-silver': '#8E9AA8',
        'mtu-orange': '#FF6B00',
        'panel-bg': '#122033',
        'panel-border': '#1E324A',
        'health-green': '#10B981',
        'alert-red': '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Roboto Mono', 'ui-monospace', 'monospace'],
      }
    },
  },
  plugins: [],
}
