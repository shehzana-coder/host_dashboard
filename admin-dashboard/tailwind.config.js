/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Sky Blue + Dark Navy — matches vocalizeweb-marketing SK tokens
                background: '#081526',   // SK.deepNavy
                surface: {
                    DEFAULT: '#0c1a2e',  // SK.navy
                    hover: '#0e2240',    // SK.navyMid
                    active: '#0e2240',
                },
                border: {
                    DEFAULT: 'rgba(125,211,252,0.18)',  // SK.borderDark
                    hover: 'rgba(125,211,252,0.30)',
                },
                primary: {
                    DEFAULT: '#ffffff',
                    muted: 'rgba(186,230,253,0.65)',    // SK.textMuted
                },
                sky: {
                    50:  '#f0f9ff',
                    100: '#e0f2fe',
                    200: '#bae6fd',
                    300: '#7dd3fc',
                    400: '#38bdf8',
                    500: '#0ea5e9',
                },
                navy: {
                    DEFAULT: '#0c1a2e',
                    deep: '#081526',
                    mid: '#0e2240',
                },
                accent: {
                    DEFAULT: '#0ea5e9',  // SK.sky500
                    hover: '#38bdf8',   // SK.sky400
                    success: '#10b981',
                    warning: '#f59e0b',
                    error: '#ef4444',
                }
            },
            fontFamily: {
                sans: ['Roboto', 'sans-serif'],
                display: ['Sora', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'Menlo', 'monospace'],
            },
            animation: {
                'slide-down': 'slideDown 0.3s ease-out forwards',
                'slide-up': 'slideUp 0.3s ease-out forwards',
            },
            keyframes: {
                slideDown: {
                    '0%': { transform: 'translateY(-100%)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(100%)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                }
            }
        },
    },
    plugins: [],
}
