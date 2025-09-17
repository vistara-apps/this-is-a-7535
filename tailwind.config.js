/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 36%, 96%)',
        text: 'hsl(222, 47%, 30%)',
        muted: 'hsl(210, 35%, 64%)',
        accent: 'hsl(34, 98%, 65%)',
        primary: 'hsl(217, 91%, 60%)',
        surface: 'hsl(0, 0%, 100%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '12px',
        'sm': '8px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(217, 45%, 75%, 0.1)',
        'modal': '0 20px 32px hsla(217, 45%, 75%, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms cubic-bezier(0.2, 0.8, 0.4, 1)',
        'slide-up': 'slideUp 300ms cubic-bezier(0.2, 0.8, 0.4, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}