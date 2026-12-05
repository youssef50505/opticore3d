import './styles/main.css';
import { applyLang, loadLang, t, type Lang } from './ui/i18n';
import { applyTheme, loadTheme, type Theme } from './ui/theme';

// The 7 screens from PROJECT-PACK §3.9.
const SCREENS = ['explorer', 'light', 'calculator', 'colors', 'cables', 'quiz', 'references'] as const;
type Screen = (typeof SCREENS)[number];

let lang: Lang = loadLang();
let theme: Theme = loadTheme();
let screen: Screen = 'explorer';
let cleanup: (() => void) | null = null; // stops animations of the screen we are leaving
let renderVersion = 0;

async function mountScreen(main: HTMLElement, target: Screen, language: Lang, version: number): Promise<void> {
  try {
    if (target === 'explorer') {
      const module = await import('./ui/explorer');
      if (version !== renderVersion) return;
      module.mountExplorer(main, language);
      cleanup = module.unmountExplorer;
    } else if (target === 'light') {
      const module = await import('./ui/lightDemo');
      if (version !== renderVersion) return;
      cleanup = module.mountLight(main, language);
    } else if (target === 'calculator') {
      const module = await import('./ui/calculator');
      if (version !== renderVersion) return;
      module.mountCalculator(main, language);
    } else if (target === 'colors') {
      const module = await import('./ui/colors');
      if (version !== renderVersion) return;
      module.mountColors(main, language);
    } else if (target === 'cables') {
      const module = await import('./ui/cables');
      if (version !== renderVersion) return;
      module.mountCables(main, language);
    } else if (target === 'quiz') {
      const module = await import('./ui/quiz');
      if (version !== renderVersion) return;
      module.mountQuiz(main, language);
    } else {
      const module = await import('./ui/references');
      if (version !== renderVersion) return;
      module.mountReferences(main, language);
    }
  } catch (error) {
    console.error('Screen failed to load:', error);
    if (version === renderVersion) main.innerHTML = `<p role="status">${t(language, 'screen.load.failed')}</p>`;
  }
}

function render(): void {
  const version = ++renderVersion;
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
  void mountScreen(main, screen, lang, version);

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
