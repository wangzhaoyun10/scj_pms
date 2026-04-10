/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#1A2B5A',
          light: '#3A6BFF',
          bg: '#4A7BFF',
        },
        bg: {
          primary: '#FFFFFF',
          secondary: '#F5F7FA',
          tertiary: '#E6EEFF',
        },
        text: {
          primary: '#1A1A1A',
          secondary: '#3A3A3A',
          tertiary: '#666666',
          disabled: '#888888',
          primaryBlue: '#3A6BFF',
        },
        status: {
          normal: '#4A90E2',
          warning: '#E74C3C',
          success: '#2ECC71',
          info: '#4A7BFF',
        },
        trend: {
          up: '#2ECC71',
          down: '#E74C3C',
          neutral: '#666666',
        },
        border: {
          default: '#E6EEFF',
          hover: '#4A7BFF',
          active: '#3A6BFF',
        },
      },
      borderRadius: {
        'none': '0',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        'full': '9999px',
      },
      boxShadow: {
        'sm': '0 1px 2px rgba(26, 43, 90, 0.05)',
        'md': '0 2px 8px rgba(26, 43, 90, 0.08)',
        'lg': '0 4px 16px rgba(26, 43, 90, 0.12)',
        'xl': '0 8px 32px rgba(26, 43, 90, 0.16)',
      },
    },
  },
  plugins: [],
}