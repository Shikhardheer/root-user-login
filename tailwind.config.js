/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#0D50DF',
        'dark-text': '#1F2937',
        'secondary-text': '#6B7280',
        'light-gray-bg': '#F9FAFB',
        'border-gray': '#E5E7EB',
        'error-red': '#EF4444',
        'success-green': '#22C55E',
      },
    },
  },
  plugins: [],
}
