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
          red: '#E53935',
          light: '#FF6F61',
          dark: '#C62828',
        },
        accent: {
          gold: '#FFD700',
          light: '#FFE066',
        },
        brand: {
          white: '#FFFFFF',
          black: '#1A1A1A',
          dark: '#121212',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(229, 57, 53, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(229, 57, 53, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}

