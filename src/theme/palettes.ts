/**
 * Colour tokens only (no React Native imports), so tests can check contrast.
 * Values are drawn from the Home Mandir artwork: cream walls (#FFF4DC), gold
 * trim (#C99331), kumkum (#A8174A), maroon (#7A1F2B) and sandalwood (#2B1206).
 */
export interface Palette {
  name: 'light' | 'dark';
  isDark: boolean;
  background: string;
  surface: string;
  surfaceAlt: string;
  /** Thin borders on cards, inputs and dividers. */
  border: string;
  /** Strong borders: outlined buttons, selected states. */
  borderStrong: string;
  text: string;
  /** Secondary text. */
  textMuted: string;
  /** Kumkum by day, diya-gold by night: buttons, selected chips, links. */
  accent: string;
  accentSoft: string;
  onAccent: string;
  /** Gold trim: ornamental hairlines and icon highlights. */
  gold: string;
  recitation: string;
  success: string;
  danger: string;
  /** Overlay used over artwork. Always dark, independent of theme. */
  scrim: string;
  /** Navigation chrome (headers and the tab bar), matching the Mandir's chip bar. */
  chrome: string;
  /** Gold rule under headers and above the tab bar. */
  chromeBorder: string;
  /** Unselected tab icons and labels. */
  tabInactive: string;
}

const light: Palette = {
  name: 'light',
  isDark: false,
  background: '#FFF8EC',
  surface: '#FFFFFF',
  surfaceAlt: '#FFF0D4',
  border: '#EAD3A6',
  borderStrong: '#A8174A',
  text: '#2B1206',
  textMuted: '#6E4B32',
  accent: '#A8174A',
  accentSoft: '#FCE6EB',
  onAccent: '#FFFFFF',
  gold: '#C99331',
  recitation: '#FFFDF6',
  success: '#2E6B30',
  danger: '#B3261E',
  scrim: 'rgba(43,18,6,0.55)',
  chrome: '#FFF4DC',
  chromeBorder: '#E3C08A',
  tabInactive: '#7A5A40',
};

const dark: Palette = {
  name: 'dark',
  isDark: true,
  background: '#1A0B04',
  surface: '#231008',
  surfaceAlt: '#2E160A',
  border: '#4D2C15',
  borderStrong: '#F5B53D',
  text: '#FFF1D6',
  textMuted: '#D8BC94',
  accent: '#F5B53D',
  accentSoft: '#3A1E0A',
  onAccent: '#2B1206',
  gold: '#C99331',
  recitation: '#140803',
  success: '#8BC98E',
  danger: '#FF8A80',
  scrim: 'rgba(26,11,4,0.6)',
  chrome: '#231008',
  chromeBorder: '#6B4415',
  tabInactive: '#C4A27A',
};

export const palettes = { light, dark };
