import './styles/main.css';
import { applyLang, loadLang, t, type Lang } from './ui/i18n';
import { applyTheme, loadTheme, type Theme } from './ui/theme';
import { mountExplorer } from './ui/explorer';
import { mountLight } from './ui/lightDemo';

// The 7 screens from PROJECT-PACK §3.9. Content comes later (one feature per task).
const SCREENS = ['explorer', 'light', 'calculator', 'colors', 'cables', 'quiz', 'references'] as const;
type Screen = (typeof SCREENS)[number];

let lang: Lang = loadLang();
let theme: Theme = loadTheme();
let screen: Screen = 'explorer';
let cleanup: (() => void) | null = null; // stops animations of the screen we are leaving

function render(): void {
  applyLang(lang);
  applyTheme(theme);
  document.title = t(lang, 'app.title');

  const links = SCREENS.map(
    (s) =>
      `<a href="#${s}" data-screen="${s}" ${s === screen ? 'aria-current="page"' : ''}>${t(lang, 'nav.' + s)}</a>`,
  ).join('');

  document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
    <div class="shell">
      <header class="topbar">
        <div class="brand"><h1>${t(lang, 'app.title')}</h1><p>${t(lang, 'app.subtitle')}</p></div>
        <div class="actions">
          <button id="lang" aria-label="${t(lang, 'toggle.language.label')}">${t(lang, 'toggle.language')}</button>
          <button id="theme" aria-label="${t(lang, 'toggle.theme.label')}">${theme === 'dark' ? '☀' : '☾'}</button>
        </div>
      </header>
      <nav class="nav" aria-label="${t(lang, 'nav.label')}">${links}</nav>
      <main id="main"></main>
    </div>`;

  const main = document.querySelector<HTMLElement>('#main')!;
  cleanup?.();
  cleanup = null;
  if (screen === 'explorer') {
    mountExplorer(main, lang);
  } else if (screen === 'light') {
    cleanup = mountLight(main, lang);
  } else {
    main.innerHTML = `<h2>${t(lang, 'nav.' + screen)}</h2><p class="placeholder">${t(lang, 'placeholder.soon')}</p>`;
  }

  document.querySelector('#lang')!.addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; render(); });
  document.querySelector('#theme')!.addEventListener('click', () => { theme = theme === 'dark' ? 'light' : 'dark'; render(); });
}

function readHash(): void {
  const h = location.hash.slice(1) as Screen;
  screen = SCREENS.includes(h) ? h : 'explorer';
}

window.addEventListener('hashchange', () => { readHash(); render(); });
readHash();
render();

// Offline support (PRD NFR): the service worker caches the app after the first load.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register('./sw.js').catch(() => { /* offline mode is optional */ });
}
