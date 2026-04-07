// Shared theme objects for sections that sit on the locked background.
// Keep these values centralized to avoid repeating hardcoded colors inline.

export const LOCKED_LIGHT = {
  // Background is provided by the locked wrapper (image + tint), so sections should be transparent.
  bg: 'transparent',

  // Surfaces
  card: 'rgba(255,255,255,0.55)',
  surface: 'rgba(255,255,255,0.55)',
  surfaceSolid: '#FFFFFF',

  // Text
  text: '#000000',
  muted: 'rgba(0,0,0,0.78)',
  subtle: 'rgba(0,0,0,0.62)',

  // Borders / accents
  border: 'rgba(0,0,0,0.18)',
  borderStrong: 'rgba(0,0,0,0.32)',
  chipBg: 'rgba(255,255,255,0.55)',

  // Effects
  shadow: '0 16px 46px rgba(0,0,0,0.10)',
};

