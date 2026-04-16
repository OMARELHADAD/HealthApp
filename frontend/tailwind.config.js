/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#667eea',
        secondary: '#764ba2',
        success: '#51cf66',
        danger: '#ff6b6b',
        warning: '#ffd93d',
        dark: '#2d3748',
        light: '#f7fafc',
      },
    },
  },
  plugins: [],
}

