import { useColorScheme } from 'react-native';
import { useStore, type ThemeSetting } from '@/state/store';
import { palettes, type Palette } from './palettes';

/**
 * Temple design system: the warm palette of the Home Mandir (cream, gold, kumkum
 * and deep sandalwood brown) carried through every screen, so the whole app feels
 * like one place of worship.
 *
 * Light = temple by day (cream walls, kumkum accent). Dark = temple at night
 * (sandalwood brown, diya-gold accent). Every text/background pairing meets
 * WCAG AA (4.5:1) or better; see tests/theme.test.ts.
 */
export { palettes, type Palette };

const { light, dark } = palettes;

export function resolvePalette(setting: ThemeSetting, system: 'light' | 'dark' | null | undefined): Palette {
  if (setting === 'system') return system === 'dark' ? dark : light;
  return setting === 'dark' ? dark : light;
}

export function usePalette(): Palette {
  const setting = useStore((s) => s.settings.theme);
  const system = useColorScheme();
  return resolvePalette(setting, system);
}

/** Artwork areas (deity heroes and cards) are always dark, whatever the theme. */
export const artworkPalette = dark;

export const fonts = {
  ui: {
    regular: 'NotoSansDevanagari_400Regular',
    medium: 'NotoSansDevanagari_500Medium',
    semibold: 'NotoSansDevanagari_600SemiBold',
    bold: 'NotoSansDevanagari_700Bold',
  },
  recitation: {
    regular: 'NotoSerifDevanagari_400Regular',
    semibold: 'NotoSerifDevanagari_600SemiBold',
  },
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, xxxl: 48 };
/** Soft, rounded geometry matching the Mandir's pills and arched frames. */
export const radius = { sm: 8, md: 12, lg: 16, pill: 999 };
/** Tracking for uppercase Latin labels (no effect on Devanagari). */
export const TRACKING = 1.6;
export const MAX_CONTENT_WIDTH = 760;
export const TOUCH = 48;
