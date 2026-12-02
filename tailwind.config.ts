import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/features/**/*.{js,ts,jsx,tsx,mdx}',
    './src/shared/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Sunday Swirls colour tokens — anchored to the logo's tropical warmth,
      // harmonised with Cinnabell's pastel playfulness.
      colors: {
        // Surfaces
        cream:    '#FFFBF0',   // dominant warm white — page background
        paper:    '#FFF3D0',   // butter yellow — section alternates
        // Brand
        teal:     '#1B7A8C',   // deep teal from logo swirls — headers, links
        'teal-light': '#3BA8BE', // lighter teal for hover states
        'teal-pale':  '#D6EFF4', // very light teal for subtle backgrounds
        // Accent
        coral:    '#E8724A',   // warm coral — primary CTA
        'coral-dark': '#C45A35', // deeper coral for hover
        'coral-light': '#FFD0A0', // peach tint — secondary backgrounds
        // Earthy
        cocoa:    '#3D2416',   // deep brown — primary text
        'cocoa-soft': '#7A4A30', // mid-brown — secondary text
        // Supporting pastels
        sage:     '#A8C090',   // soft sage — decorative
        'sage-pale': '#E4EDD9', // pale sage — section backgrounds
        lavender: '#C8B8DC',   // soft lavender — decorative only
        // Functional
        success:  '#5A8C5A',
        warning:  '#E8A030',
        error:    '#CC3A2A',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body:    ['DM Sans', 'sans-serif'],
        accent:  ['Caveat', 'cursive'],
        brand:   ['Sacramento', 'cursive'],
      },
      fontSize: {
        // Typescale — works across desktop and mobile
        'display-2xl': ['clamp(3rem, 7vw, 6rem)',   { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-xl':  ['clamp(2.25rem, 5vw, 4rem)', { lineHeight: '1.1',  letterSpacing: '-0.02em' }],
        'display-lg':  ['clamp(1.75rem, 4vw, 3rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'display-md':  ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.2' }],
        'display-sm':  ['clamp(1.25rem, 2.5vw, 1.75rem)', { lineHeight: '1.3' }],
        'body-lg':     ['1.125rem', { lineHeight: '1.7' }],
        'body-md':     ['1rem',     { lineHeight: '1.65' }],
        'body-sm':     ['0.875rem', { lineHeight: '1.6' }],
        'label':       ['0.8125rem', { lineHeight: '1.4', letterSpacing: '0.01em' }],
      },
      spacing: {
        // Section rhythm
        'section-sm': '3rem',    // 48px
        'section-md': '5rem',    // 80px
        'section-lg': '7rem',    // 112px
        'section-xl': '9rem',    // 144px
      },
      borderRadius: {
        // Sunday Swirls uses warm, slightly organic rounding — not perfect circles
        'card':   '1.25rem',    // 20px — product cards
        'badge':  '0.875rem',   // 14px — price badges, tags
        'pill':   '100px',      // — full pill for small buttons
        'sticker': '1.5rem',    // 24px — decorative stickers
      },
      boxShadow: {
        'card':    '0 2px 20px rgba(61,36,22,0.08)',
        'card-hover': '0 8px 32px rgba(61,36,22,0.14)',
        'float':   '0 4px 24px rgba(61,36,22,0.12)',
        'drawer':  '-4px 0 40px rgba(61,36,22,0.16)',
      },
      backgroundImage: {
        // Subtle paper texture via CSS gradient
        'paper-texture': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Crect width='4' height='4' fill='%23FFF3D0'/%3E%3Ccircle cx='1' cy='1' r='0.5' fill='%23e8c870' opacity='0.3'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%':   { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'slide-in-right': {
          '0%':   { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'wiggle': {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%':      { transform: 'rotate(2deg)' },
        },
      },
      animation: {
        'fade-up':        'fade-up 0.5s ease-out forwards',
        'fade-in':        'fade-in 0.4s ease-out forwards',
        'scale-in':       'scale-in 0.4s ease-out forwards',
        'slide-in-right': 'slide-in-right 0.4s cubic-bezier(0.16,1,0.3,1) forwards',
        'wiggle':         'wiggle 0.4s ease-in-out',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}

export default config
