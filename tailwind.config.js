/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
        xl: '3rem',
        '2xl': '4rem',
      },
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        border: 'var(--color-border)', /* Primary with opacity */
        input: 'var(--color-input)', /* Muted background */
        ring: 'var(--color-ring)', /* Warm harvest orange */
        background: 'var(--color-background)', /* Warm off-white / Deep dark */
        foreground: 'var(--color-foreground)', /* Near-black / Reduced white */
        primary: {
          DEFAULT: 'var(--color-primary)', /* Deep forest green / Lighter green */
          foreground: 'var(--color-primary-foreground)', /* white / Dark background */
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)', /* Rich earth brown / Lighter brown */
          foreground: 'var(--color-secondary-foreground)', /* white / Dark background */
        },
        accent: {
          DEFAULT: 'var(--color-accent)', /* Warm harvest orange / Lighter orange */
          foreground: 'var(--color-accent-foreground)', /* black / Dark background */
        },
        destructive: {
          DEFAULT: 'var(--color-destructive)', /* Muted red-brown / Lighter red-brown */
          foreground: 'var(--color-destructive-foreground)', /* white / Dark background */
        },
        success: {
          DEFAULT: 'var(--color-success)', /* Healthy plant green / Lighter green */
          foreground: 'var(--color-success-foreground)', /* white / Dark background */
        },
        warning: {
          DEFAULT: 'var(--color-warning)', /* Golden wheat / Lighter wheat */
          foreground: 'var(--color-warning-foreground)', /* black / Dark background */
        },
        error: {
          DEFAULT: 'var(--color-error)', /* Muted red-brown / Lighter red-brown */
          foreground: 'var(--color-error-foreground)', /* white / Dark background */
        },
        muted: {
          DEFAULT: 'var(--color-muted)', /* Muted background / Higher elevation */
          foreground: 'var(--color-muted-foreground)', /* Medium gray / Muted white */
        },
        card: {
          DEFAULT: 'var(--color-card)', /* Elevated surface / Dark surface */
          foreground: 'var(--color-card-foreground)', /* On-surface text / Reduced white */
        },
        popover: {
          DEFAULT: 'var(--color-popover)', /* Elevated surface / Dark surface */
          foreground: 'var(--color-popover-foreground)', /* On-surface text / Reduced white */
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        caption: ['var(--font-caption)', 'sans-serif'],
        data: ['var(--font-data)', 'monospace'],
      },
      spacing: {
        xs: 'var(--spacing-xs)', /* 6px */
        sm: 'var(--spacing-sm)', /* 12px */
        md: 'var(--spacing-md)', /* 18px */
        lg: 'var(--spacing-lg)', /* 24px */
        xl: 'var(--spacing-xl)', /* 36px */
        '2xl': 'var(--spacing-2xl)', /* 48px */
        '3xl': 'var(--spacing-3xl)', /* 72px */
        '4xl': 'var(--spacing-4xl)', /* 96px */
        '5xl': 'var(--spacing-5xl)', /* 144px */
      },
      borderRadius: {
        sm: 'var(--radius-sm)', /* 6px */
        md: 'var(--radius-md)', /* 12px */
        lg: 'var(--radius-lg)', /* 18px */
        xl: 'var(--radius-xl)', /* 24px */
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        xl: 'var(--shadow-xl)',
        '2xl': 'var(--shadow-2xl)',
      },
      ringWidth: {
        3: '3px',
      },
      ringOffsetWidth: {
        3: '3px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        spring: 'cubic-bezier(0.34, 1.26, 0.64, 1)',
      },
      transitionDuration: {
        smooth: '250ms',
      },
      keyframes: {
        'pulse-subtle': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        },
        'scale-in': {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        'pulse-subtle': 'pulse-subtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scale-in': 'scale-in 250ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'slide-down': 'slide-down 250ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
    },
  },
  plugins: [],
}