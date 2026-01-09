/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0B0D10',    /* Slightly darker for deeper contrast */
        'bg-surface': '#13161B',
        'bg-surface-hover': '#1A1E25',
        
        'text-primary': '#F5F7FA',
        'text-secondary': '#B4BBC7',
        'text-muted': '#6B7280',
        
        'silver': '#C7CCD6',
        
        /* Revised Purple: More electric, less "pastel" */
        'accent-primary': '#7C3AED', 
        'accent-hover': '#8B5CF6',
        'accent-deep': '#4C1D95',
        
        'border-subtle': 'rgba(255, 255, 255, 0.08)',
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],     /* Clean, modern geometry */
        heading: ['Michroma', 'sans-serif'], /* Wide, technical, "Car Brand" feel */
      },
      boxShadow: {
        'glow': '0 0 20px rgba(124, 58, 237, 0.35)',
        'glow-lg': '0 0 40px rgba(124, 58, 237, 0.25)',
      },
      backgroundImage: {
        'gradient-silver': 'linear-gradient(135deg, #F5F7FA 0%, #C7CCD6 100%)',
        'gradient-dark': 'linear-gradient(to bottom, rgba(11,13,16,0), #0B0D10)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};