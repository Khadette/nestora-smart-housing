/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Core Nestora design system (see UI Components reference panel)
        navy: {
          DEFAULT: '#152342',
          light: '#22335c',
          dark: '#0c1830',
        },
        emerald: {
          DEFAULT: '#0F5C4C',
          light: '#177a63',
          dark: '#0a4237',
        },
        gold: {
          DEFAULT: '#C9A15A',
          light: '#dab97d',
          dark: '#a9803e',
        },
        surface: {
          DEFAULT: '#F5F6F8',
          dark: '#0f1524',
        },
        card: {
          DEFAULT: '#FFFFFF',
          dark: '#161d30',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [],
}
