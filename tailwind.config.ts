import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#000000', // Negro principal
          secondary: '#1A1A1A', // Negro secundario
          light: '#2A2A2A', // Negro claro
          accent: '#D4AF37', // Dorado principal
          accentLight: '#F4E4BC', // Dorado claro
          accentDark: '#B8860B', // Dorado oscuro
          grayLight: '#D8D8D8', // Gris cálido claro
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        heading: ['Cinzel', 'ui-serif', 'Georgia', 'serif'],
        body: ['Lato', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      container: {
        center: true,
        padding: '1rem',
        screens: {
          '2xl': '1200px',
        },
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 700ms ease-out both',
      },
    },
  },
  plugins: [],
}

export default config


