import ar from '../content/ar.json';
import en from '../content/en.json';

export type Lang = 'ar' | 'en';
type Dict = Record<string, string>;

const dictionaries: Record<Lang, Dict> = { ar, en };
const STORAGE_KEY = 'opticore.lang';

// Arabic is the primary language; only the choice is stored locally (no cookies).
export function loadLang(): Lang {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === 'en' ? 'en' : 'ar';
}

export function applyLang(lang: Lang): void {
  localStorage.setItem(STORAGE_KEY, lang);
  document.documentElement.lang = lang;
  // dir flips the whole layout; CSS uses logical properties so it just works.
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

export function t(lang: Lang, key: string): string {
  return dictionaries[lang][key] ?? key;
}
