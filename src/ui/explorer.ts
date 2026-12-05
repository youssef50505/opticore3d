import { OptiCoreScene } from '../scene/sceneRoot';
import { layerById, layersFor, type LayerInfo, type Mode } from '../config/layers';
import { t, type Lang } from './i18n';
import { esc } from './dom';

// The canvas and the 3D scene live for the whole session. When the page chrome is re-drawn
// (language or theme change) we only move the same canvas into the new DOM: no reload, no leak.
const canvas = document.createElement('canvas');
canvas.className = 'stage-canvas';
canvas.tabIndex = -1;
canvas.setAttribute('role', 'img');

let scene: OptiCoreScene | null = null;
let status: 'idle' | 'loading' | 'ready' | 'failed' = 'idle';
let mode: Mode = 'cable';
let selected: string | null = null;
let explode = 0;
let lang: Lang = 'ar';
let host: HTMLElement | null = null;
let observer: ResizeObserver | null = null;

async function ensureScene(): Promise<void> {
  if (status !== 'idle') return;
  status = 'loading';
  try {
    scene = new OptiCoreScene(canvas, {
      onSelect: (id) => { selected = id; renderPanel(); },
      onContextLost: () => { status = 'failed'; renderPanel(); },
      onContextRestored: () => { status = 'ready'; renderPanel(); },
    });
    await scene.init();
    scene.setMode(mode);
    status = 'ready';
  } catch (err) {
    console.error('3D viewer failed:', err);
    status = 'failed';
  }
  renderPanel();
}

const otherLang = (l: Lang): Lang => (l === 'ar' ? 'en' : 'ar');

function infoCard(layer: LayerInfo | undefined): string {
  if (!layer) return `<p class="muted">${t(lang, 'explorer.pick')}</p>`;
  const specs = layer.specs
    .map((s) => `<li>${t(lang, 'spec.' + s.key)}: <b><bdi dir="ltr">${s.value} ${s.unit}</bdi></b> <small class="muted"><bdi dir="ltr">(${s.source})</bdi></small></li>`)
    .join('');
  return `
    <h3>${layer.name[lang]} <small class="term" lang="${otherLang(lang)}">${layer.name[otherLang(lang)]}</small></h3>
    <p>${layer.function[lang]}</p>
    ${specs ? `<ul class="specs">${specs}</ul>` : ''}
    <p class="muted src">${t(lang, 'explorer.sources')}: <bdi dir="ltr">${layer.sources.join(', ')}</bdi></p>`;
}

function fallbackDiagram(): string {
  const part = (id: string, shape: string) => {
    const layer = layerById(id)!;
    const active = selected === id;
    return `<g class="fallback-part${active ? ' is-selected' : ''}" fill="${layer.color}" data-layer="${id}" role="button" tabindex="0" aria-label="${esc(layer.name[lang])}" aria-pressed="${active}">${shape}</g>`;
  };

  const svg = mode === 'fiber'
    ? `${part('coating', '<circle cx="160" cy="130" r="104" />')}
       ${part('cladding', '<circle cx="160" cy="130" r="78" />')}
       ${part('core', '<circle cx="160" cy="130" r="38" />')}`
    : `${part('sheath', '<circle cx="160" cy="130" r="112" />')}
       ${part('aramid', '<circle cx="160" cy="130" r="94" />')}
       ${part('waterblock', '<circle cx="160" cy="130" r="76" />')}
       ${part('buffertube', [0, 1, 2, 3, 4, 5].map((i) => {
         const angle = i * Math.PI / 3 - Math.PI / 2;
         const x = 160 + Math.cos(angle) * 43;
         const y = 130 + Math.sin(angle) * 43;
         return `<circle cx="${x}" cy="${y}" r="21" />`;
       }).join(''))}
       ${part('fiber', [0, 1, 2, 3, 4, 5].map((i) => {
         const angle = i * Math.PI / 3 - Math.PI / 2;
         const x = 160 + Math.cos(angle) * 43;
         const y = 130 + Math.sin(angle) * 43;
         return `<circle cx="${x}" cy="${y}" r="7" />`;
       }).join(''))}
       ${part('frp', '<circle cx="160" cy="130" r="15" />')}`;

  return `<svg class="fallback-svg" viewBox="0 0 320 260" role="group" aria-label="${esc(t(lang, 'explorer.alt'))}">${svg}</svg>`;
}

function renderPanel(): void {
  if (!host) return;
  const stage = host.querySelector<HTMLElement>('#stage');
  const dyn = host.querySelector<HTMLElement>('#panel-dynamic');
  const msg = host.querySelector<HTMLElement>('#stage-msg');
  if (msg) {
    msg.hidden = status === 'ready';
    msg.classList.toggle('fallback-message', status === 'failed');
    msg.textContent = status === 'failed' ? t(lang, 'explorer.failed') : t(lang, 'explorer.loading');
  }
  if (status === 'failed' && stage) {
    canvas.hidden = true;
    const existing = stage.querySelector('.fallback-svg');
    if (existing) existing.outerHTML = fallbackDiagram();
    else stage.insertAdjacentHTML('beforeend', fallbackDiagram());
  } else {
    canvas.hidden = false;
    stage?.querySelector('.fallback-svg')?.remove();
  }
  if (!dyn) return;
  const layers = layersFor(mode);
  dyn.innerHTML = `
    <div class="seg" role="group" aria-label="${t(lang, 'explorer.mode')}">
      ${(['cable', 'fiber'] as Mode[])
        .map((m) => `<button data-mode="${m}" aria-pressed="${m === mode}">${t(lang, 'explorer.mode.' + m)}</button>`)
        .join('')}
    </div>
    <div class="chips" role="group" aria-label="${t(lang, 'explorer.layers')}">
      ${layers
        .map(
          (l) => `<button class="chip" data-layer="${l.id}" aria-pressed="${l.id === selected}">
            <span class="swatch" data-color="${l.color}" aria-hidden="true"></span>${l.name[lang]}</button>`,
        )
        .join('')}
    </div>
    <article class="card" aria-live="polite">${infoCard(selected ? layerById(selected) : undefined)}</article>`;

  dyn.querySelectorAll<HTMLElement>('.swatch').forEach((s) => { s.style.background = s.dataset.color!; }); // CSSOM is CSP-safe, style="" attributes are not
  dyn.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((b) =>
    b.addEventListener('click', () => {
      mode = b.dataset.mode as Mode;
      selected = null;
      explode = 0;
      const slider = host?.querySelector<HTMLInputElement>('#explode');
      if (slider) slider.value = '0';
      if (status === 'ready') scene?.setMode(mode);
      renderPanel();
    }),
  );
  dyn.querySelectorAll<HTMLButtonElement>('[data-layer]').forEach((b) =>
    b.addEventListener('click', () => {
      if (status === 'ready') scene?.selectLayer(b.dataset.layer!);
      else { selected = selected === b.dataset.layer ? null : b.dataset.layer!; renderPanel(); }
    }),
  );
}

export function mountExplorer(container: HTMLElement, language: Lang): void {
  lang = language;
  host = container;
  container.innerHTML = `
    <section class="explorer">
      <div class="stage" id="stage">
        <p id="stage-msg" class="stage-msg" role="status"></p>
      </div>
      <p class="notice">${t(lang, 'notice.exaggerated')}</p>
      <div class="panel">
        <div id="panel-dynamic"></div>
        <label class="slider">${t(lang, 'explorer.explode')}
          <input id="explode" type="range" min="0" max="100" value="${Math.round(explode * 100)}" />
        </label>
        <p class="muted hint">${t(lang, 'explorer.hint')}</p>
      </div>
    </section>`;

  const stage = container.querySelector<HTMLElement>('#stage')!;
  stage.prepend(canvas);
  canvas.setAttribute('aria-label', t(lang, 'explorer.alt'));
  stage.addEventListener('click', (event) => {
    if (status !== 'failed') return;
    const target = (event.target as Element).closest<SVGGElement>('.fallback-part');
    if (!target) return;
    selected = selected === target.dataset.layer ? null : target.dataset.layer!;
    renderPanel();
  });
  stage.addEventListener('keydown', (event) => {
    if (status !== 'failed' || (event.key !== 'Enter' && event.key !== ' ')) return;
    const target = (event.target as Element).closest<SVGGElement>('.fallback-part');
    if (!target) return;
    event.preventDefault();
    selected = selected === target.dataset.layer ? null : target.dataset.layer!;
    renderPanel();
  });

  container.querySelector<HTMLInputElement>('#explode')!.addEventListener('input', (e) => {
    explode = Number((e.target as HTMLInputElement).value) / 100;
    scene?.setExplode(explode);
  });

  observer?.disconnect();
  observer = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    scene?.resize(Math.floor(width), Math.floor(height));
  });
  observer.observe(stage);

  renderPanel();
  void ensureScene();
}

export function unmountExplorer(): void {
  observer?.disconnect();
  host = null;
}
