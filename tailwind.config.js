/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(210, 80%, 50%)",
        accent: "hsl(130, 70%, 45%)",
        bg: "hsl(220, 20%, 10%)",
        surface: "hsl(220, 20%, 15%)",
        textPrimary: "hsl(0, 0%, 95%)",
        textSecondary: "hsl(0, 0%, 75%)",
        success: "hsl(130, 70%, 45%)",
        danger: "hsl(0, 70%, 55%)",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.2)',
      },
    },
  },
  plugins: [],
}