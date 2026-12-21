import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      screens: {
        xs: '390px',
        '3xl': '1920px',
        ultrawide: '2560px',
        superwide: '3440px',
      },
      colors: {
        // Paleta oficial Aramayus Art
        'inca-gold': '#C8860A',
        'inca-gold-dark': '#9E6806',
        'andean-black': '#1A0A00',
        'wiphala-red': '#8B1A1A',
        'coca-green': '#2D5A3D',
        'textile-purple': '#7B5EA7',
        'wool-cream': '#F5F0E8',
        'warm-mid': '#F0EBE0',
        'warm-stone': '#E8E0D2',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Amatic SC', 'sans-serif'],
        heading: ['var(--font-heading)', 'Montserrat', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'Montserrat', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'andean-pattern':
          'repeating-linear-gradient(90deg,#C8860A 0px,#C8860A 8px,#8B1A1A 8px,#8B1A1A 16px,#2D5A3D 16px,#2D5A3D 24px,#7B5EA7 24px,#7B5EA7 32px,#1A0A00 32px,#1A0A00 40px,#7B5EA7 40px,#7B5EA7 48px,#2D5A3D 48px,#2D5A3D 56px,#8B1A1A 56px,#8B1A1A 64px)',
      },
      animation: {
        'fade-in': 'fadeIn 0.45s ease-out',
        'slide-up': 'slideUp 0.45s ease-out',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
