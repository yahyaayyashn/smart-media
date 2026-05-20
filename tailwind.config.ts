import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // --- SIDEBAR & TOPBAR (dark) ---
        sidebar: {
          bg: '#0F2044',
          hover: '#1a3060',
          active: '#1E3A7B',
          border: '#1E3060',
          text: '#FFFFFF',
          'text-muted': '#8DA4C8',
        },

        // --- CONTENT AREA (light) ---
        content: {
          bg: '#F0F4F8', // page background
          card: '#FFFFFF', // card background
          border: '#E2E8F0', // card/table borders
          'text-primary': '#1A2B4A',
          'text-muted': '#64748B',
          'text-subtle': '#94A3B8',
        },

        // --- BRAND ACCENT ---
        primary: {
          DEFAULT: '#2563EB', // blue (sidebar active, buttons)
          hover: '#1D4ED8',
          light: '#EFF6FF', // light blue bg for badges
          muted: 'rgba(37, 99, 235, 0.12)',
        },

        // --- STATUS COLORS ---
        success: {
          DEFAULT: '#10B981',
          muted: '#ECFDF5',
          text: '#065F46',
        },
        warning: {
          DEFAULT: '#F59E0B',
          muted: '#FFFBEB',
          text: '#92400E',
        },
        danger: {
          DEFAULT: '#EF4444',
          muted: '#FEF2F2',
          text: '#991B1B',
        },

        // --- STAT CARD ICON COLORS ---
        teal: {
          DEFAULT: '#0EA5E9',
          muted: '#E0F2FE',
        },
        green: {
          DEFAULT: '#10B981',
          muted: '#ECFDF5',
        },
        orange: {
          DEFAULT: '#F59E0B',
          muted: '#FEF3C7',
        },
        purple: {
          DEFAULT: '#8B5CF6',
          muted: '#F5F3FF',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Sora', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.10)',
      },
      borderRadius: {
        card: '10px',
      },
      keyframes: {
        pulseDot: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(16, 185, 129, 0.5)' },
          '50%': { boxShadow: '0 0 0 6px rgba(16, 185, 129, 0)' },
        },
        pulseWarn: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(245, 158, 11, 0.5)' },
          '50%': { boxShadow: '0 0 0 6px rgba(245, 158, 11, 0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'pulse-dot': 'pulseDot 2s ease-out infinite',
        'pulse-warn': 'pulseWarn 2s ease-out infinite',
        shimmer: 'shimmer 1.6s linear infinite',
        'slide-in-right': 'slideInRight 0.25s ease-out',
        'fade-in': 'fadeIn 0.2s ease-out',
      },
    },
  },
  plugins: [],
} satisfies Config;
