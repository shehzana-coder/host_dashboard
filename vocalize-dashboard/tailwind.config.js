/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                /* ── Sky Blue + Dark Navy — matches SK tokens ── */
                primary: {
                    50:  '#f0f9ff',
                    100: '#e0f2fe',
                    200: '#bae6fd',
                    300: '#7dd3fc',
                    400: '#38bdf8',
                    500: '#0ea5e9',
                    600: '#0284c7',
                    700: '#0369a1',
                    800: '#075985',
                    900: '#0c1a2e',
                },
                accent: {
                    50:  '#f0f9ff',
                    100: '#e0f2fe',
                    200: '#bae6fd',
                    300: '#7dd3fc',
                    400: '#38bdf8',
                    500: '#0ea5e9',
                    600: '#0284c7',
                },
                navy: {
                    DEFAULT: '#0c1a2e',
                    deep:    '#081526',
                    mid:     '#0e2240',
                },
                neutral: {
                    50:  '#f0f9ff',
                    100: '#e0f2fe',
                    200: 'rgba(186,230,253,0.65)',
                    300: 'rgba(125,211,252,0.35)',
                    400: 'rgba(125,211,252,0.18)',
                    500: 'rgba(125,211,252,0.12)',
                    900: '#0c1a2e',
                },
                success: '#10B981',
                warning: '#F59E0B',
                danger:  '#EF4444',
            },

            fontFamily: {
                sans:    ['Roboto', 'Figtree', 'sans-serif'],
                display: ['Sora', 'DM Sans', 'sans-serif'],
                mono:    ['JetBrains Mono', 'monospace'],
            },

            fontSize: {
                '2xs': ['10px', { lineHeight: '14px' }],
                'xs':  ['11px', { lineHeight: '16px' }],
                'sm':  ['12.5px', { lineHeight: '18px' }],
                'base':['14px', { lineHeight: '22px' }],
                'lg':  ['16px', { lineHeight: '24px' }],
                'xl':  ['20px', { lineHeight: '28px' }],
                '2xl': ['24px', { lineHeight: '32px' }],
                '3xl': ['28px', { lineHeight: '36px' }],
            },

            letterSpacing: {
                tighter: '-0.04em',
                tight:   '-0.02em',
                snug:    '-0.012em',
                normal:  '0em',
            },

            borderRadius: {
                'sm': '6px',
                'md': '8px',
                'lg': '10px',
                'xl': '14px',
                '2xl':'18px',
            },

            boxShadow: {
                'card':         '0 1px 3px rgba(14,165,233,0.07), 0 4px 20px rgba(14,165,233,0.05)',
                'card-hover':   '0 4px 8px rgba(14,165,233,0.10), 0 12px 32px rgba(14,165,233,0.08)',
                'btn':          '0 1px 4px rgba(14,165,233,0.25), 0 0 0 1px rgba(14,165,233,0.15)',
                'btn-hover':    '0 3px 10px rgba(14,165,233,0.35), 0 0 0 1px rgba(14,165,233,0.25)',
                'sidebar-active':'0 2px 8px rgba(14,165,233,0.30), 0 0 0 1px rgba(14,165,233,0.20)',
                'glow-blue':    '0 0 20px rgba(14,165,233,0.15)',
            },

            backgroundImage: {
                'blue-mesh':      'radial-gradient(ellipse 80% 50% at 20% -10%, rgba(14,165,233,0.07) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 85% 110%, rgba(56,189,248,0.06) 0%, transparent 55%)',
                'btn-primary':    'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)',
                'card-shimmer':   'linear-gradient(160deg, rgba(14,165,233,0.035) 0%, transparent 40%)',
                'sidebar-active': 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)',
                'glow-line':      'linear-gradient(90deg, transparent, rgba(14,165,233,0.35), transparent)',
            },

            animation: {
                'fade-up':    'fadeSlideUp 0.55s cubic-bezier(0.22,1,0.36,1) both',
                'pulse-live': 'pulseLive 2.4s ease-in-out infinite',
            },

            keyframes: {
                fadeSlideUp: {
                    from: { opacity: '0', transform: 'translateY(12px)' },
                    to:   { opacity: '1', transform: 'translateY(0)' },
                },
                pulseLive: {
                    '0%,100%': { boxShadow: '0 0 0 2px rgba(16,185,129,0.20), 0 0 8px rgba(16,185,129,0.4)' },
                    '50%':     { boxShadow: '0 0 0 4px rgba(16,185,129,0.10), 0 0 14px rgba(16,185,129,0.5)' },
                },
            },

            transitionTimingFunction: {
                'spring': 'cubic-bezier(0.22, 1, 0.36, 1)',
            },
        },
    },
    plugins: [],
}