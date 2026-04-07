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

export const shadows = {
  sm: '0 1px 2px rgba(0,0,0,0.05)',
  md: '0 4px 16px rgba(0,0,0,0.08)',
  lg: '0 18px 48px rgba(0,0,0,0.08)',
  xl: '0 28px 68px rgba(0,0,0,0.08)',
  dark: '0 18px 54px rgba(0,0,0,0.24)',
};
