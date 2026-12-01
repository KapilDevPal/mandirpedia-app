import assert from 'node:assert/strict';
import { test } from 'node:test';
import { palettes, type Palette } from '../src/theme/palettes.ts';

const lum = (hex: string) => {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [x = 0, y = 0] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

/** Every foreground/background pairing the UI actually renders. */
const pairs = (p: Palette): [string, keyof Palette, keyof Palette][] => [
  ['text on background', 'text', 'background'],
  ['text on surface', 'text', 'surface'],
  ['text on surfaceAlt', 'text', 'surfaceAlt'],
  ['text on recitation', 'text', 'recitation'],
  ['muted on background', 'textMuted', 'background'],
  ['muted on surface', 'textMuted', 'surface'],
  ['muted on surfaceAlt', 'textMuted', 'surfaceAlt'],
  ['accent on background', 'accent', 'background'],
  ['accent on surface', 'accent', 'surface'],
  ['accent on recitation', 'accent', 'recitation'],
  ['onAccent on accent', 'onAccent', 'accent'],
  ['accent on chrome', 'accent', 'chrome'],
  ['tabInactive on chrome', 'tabInactive', 'chrome'],
  ['text on chrome', 'text', 'chrome'],
  ['danger on background', 'danger', 'background'],
  ['text on accentSoft', 'text', 'accentSoft'],
];

for (const p of Object.values(palettes)) {
  test(`${p.name} palette meets WCAG AA (4.5:1) for text`, () => {
    for (const [label, fg, bg] of pairs(p)) {
      const ratio = contrast(p[fg] as string, p[bg] as string);
      assert.ok(ratio >= 4.5, `${p.name}: ${label} is ${ratio.toFixed(2)}:1`);
    }
  });
}
