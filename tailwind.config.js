/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#7B4F3F', // بني متوسط
        secondary: '#D2B48C', // بيج دافئ
        accent: '#C9A66B', // ذهبي
        darkBrown: '#4B2E2E',
        lightBrown: '#A67B5B',
        beige: '#D2B48C',
        cream: '#F5F5DC',
        offWhite: '#FAF9F6',
        taupe: '#8B7E74',
        sand: '#E6D5B8',
        black: '#000',
        danger: '#EF4444',
        success: '#10B981',
      },
      fontFamily: {
        'cairo': ['Cairo', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}