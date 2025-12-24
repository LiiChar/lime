/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f7fdee',
          100: '#e9fbcf',
          200: '#d4f7ab',
          300: '#b5f27b',
          400: '#8fe63f',
          500: '#6cd323',
          600: '#50ae1c',
          700: '#3f8a18',
          800: '#346e16',
          900: '#2c5a15',
          950: '#152f09',
        },
        lime: {
          50: '#f7fdee',
          100: '#e9fbcf',
          200: '#d4f7ab',
          300: '#b5f27b',
          400: '#8fe63f',
          500: '#6cd323',
          600: '#50ae1c',
          700: '#3f8a18',
          800: '#346e16',
          900: '#2c5a15',
          950: '#152f09',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
