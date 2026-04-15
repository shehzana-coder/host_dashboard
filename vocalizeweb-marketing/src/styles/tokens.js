// src/styles/tokens.js
// Shared design tokens used across all components.
// Palette is strict monochrome + neutral greys; semantic colors are reserved for status only.
export const C = {
  // Inverted theme: dark surfaces, light text.
  white: '#000000',
  surface: '#000000',
  surfaceAlt: '#111827',
  border: '#1F2937',
  borderDark: '#374151',
  black: 'rgb(206,206,206)',
  blackDeep: 'rgb(206,206,206)',
  grey900: '#111827',
  grey700: '#E5E7EB',
  grey500: '#9CA3AF',
  grey400: '#6B7280',
  grey200: '#374151',
  grey100: '#1F2937',
  textPrimary: 'rgb(206,206,206)',
  textSecond: 'rgb(206,206,206)',
  textMuted: 'rgb(206,206,206)',
  green: '#10B981', // semantic only (success states)
  red: '#EF4444', // semantic only (error states)
  amber: '#F59E0B', // semantic only (warning states)
};

// ── Unified Site Theme: Sky Blue + Dark Navy ─────────────────────────────────
// This is the single source of truth for the site's color palette.
// All pages and sections should use SK instead of defining local palettes.
export const SK = {
  // Dark backgrounds
  deepNavy:    '#081526',
  navy:        '#0c1a2e',
  navyMid:     '#0e2240',

  // Primary accent — Sky Blue
  sky500:      '#0ea5e9',
  sky400:      '#38bdf8',
  sky300:      '#7dd3fc',
  sky200:      '#bae6fd',
  sky100:      '#e0f2fe',
  sky50:       '#f0f9ff',

  // Neutrals
  white:       '#ffffff',

  // Borders
  borderDark:  'rgba(125,211,252,0.18)',
  borderMid:   'rgba(125,211,252,0.12)',
  borderLight: 'rgba(125,211,252,0.10)',

  // Glows
  glowPrimary: 'rgba(56,189,248,0.15)',
  glowAccent:  'rgba(14,165,233,0.10)',

  // Text — on dark backgrounds
  textWhite:   '#ffffff',
  textSky:     '#e0f2fe',
  textMuted:   'rgba(186,230,253,0.65)',

  // Text — on light backgrounds
  textDark:    '#0c1a2e',
  textDarkSub: '#1e3a5f',
  textDarkMut: '#4a7fa5',

  // Semantic (inherited)
  green:       '#10B981',
  red:         '#EF4444',
  amber:       '#F59E0B',
};

export const shadows = {
  sm: '0 1px 2px rgba(0,0,0,0.05)',
  md: '0 4px 16px rgba(0,0,0,0.08)',
  lg: '0 18px 48px rgba(0,0,0,0.08)',
  xl: '0 28px 68px rgba(0,0,0,0.08)',
  dark: '0 18px 54px rgba(0,0,0,0.24)',
};
