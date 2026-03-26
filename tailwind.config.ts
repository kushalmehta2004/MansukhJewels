import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Luxury Color Palette from Design Doc
        // Primary Colors
        'champagne-beige': '#E8D8C8',
        'warm-nude': '#D9B8A0',
        'ivory': '#F6F1EB',
        
        // Accent Colors
        'luxury-gold': '#C9A646',
        'royal-blue': '#1F3A5F',
        'emerald': '#0F3D2E',
        
        // Text Colors
        'text-primary': '#2B2B2B',
        'text-secondary': '#6E6E6E',
        
        // Keep CSS variables for dynamic theming
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      spacing: {
        'luxury-sm': '80px',
        'luxury-md': '120px',
        'luxury-lg': '160px',
      },
      animation: {
        'slow-zoom': 'zoom 20s ease-in-out infinite',
      },
      keyframes: {
        zoom: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
