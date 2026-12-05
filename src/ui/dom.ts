import screens from '../content/screens.json';
import type { Lang } from './i18n';

type Strings = Record<string, string>;

/** Labels for one screen in the current language (content/screens.json). */
export function labels(screen: 'calculator' | 'colors' | 'cables' | 'quiz' | 'references', lang: Lang): Strings {
  return (screens as unknown as Record<string, Record<Lang, Strings>>)[screen][lang];
}

/** Pick the Arabic or English text of a bilingual object. */
export const pick = (o: Record<Lang, string>, lang: Lang): string => o[lang];

/** Escape text before putting it in innerHTML. */
export const esc = (s: string): string =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/**
 * Colors are set through the CSSOM (element.style) because the strict CSP forbids
 * inline style="" attributes. Elements carry data-color="#rrggbb".
 */
export function applySwatches(root: ParentNode): void {
  root.querySelectorAll<HTMLElement>('[data-color]').forEach((el) => {
    el.style.background = el.dataset.color!;
  });
}
