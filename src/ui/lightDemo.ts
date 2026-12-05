import { LIGHT_DEMO } from '../config/dimensions';
import { layerById } from '../config/layers';
import { acceptanceAngle, criticalAngle, entryToAxisAngle, numericalAperture, refract, traceRay } from '../physics/snell';
import { t, type Lang } from './i18n';

const N1 = LIGHT_DEMO.n1Core.value;
const N2 = LIGHT_DEMO.n2Cladding.value;
const FIBER_UNITS = 30; // fiber length in core-radius units (stretched sideways so bounces are visible)
const PULSES = 4; // PROJECT-PACK §4.8: 4 evenly spaced pulses
const SPEED = 240; // px per second, constant
const EXIT_PX = 150;

interface Pt { x: number; y: number }

/** Point at distance s along a polyline. */
function pointAt(path: Pt[], lens: number[], s: number): Pt {
  let i = 1;
  while (i < lens.length - 1 && lens[i] < s) i++;
  const seg = lens[i] - lens[i - 1] || 1;
  const k = Math.min(1, Math.max(0, (s - lens[i - 1]) / seg));
  return { x: path[i - 1].x + (path[i].x - path[i - 1].x) * k, y: path[i - 1].y + (path[i].y - path[i - 1].y) * k };
}

export function mountLight(container: HTMLElement, lang: Lang): () => void {
  const critical = criticalAngle(N1, N2);
  const na = numericalAperture(N1, N2);
  const accept = acceptanceAngle(N1, N2);

  container.innerHTML = `
    <section class="light">
      <h2>${t(lang, 'nav.light')}</h2>
      <div class="stage light-stage" id="light-stage">
        <canvas id="light-canvas" role="img" aria-label="${t(lang, 'light.alt')}"></canvas>
      </div>
      <p class="notice">${t(lang, 'notice.exaggerated')} ${t(lang, 'light.n.notice')}</p>
      <div class="panel">
        <label class="slider">${t(lang, 'light.angle')}: <b><bdi dir="ltr" id="angle-out"></bdi></b>
          <input id="angle" type="range" min="0" max="30" step="0.5" value="8" />
        </label>
        <button id="play" class="chip" aria-pressed="true">${t(lang, 'light.pause')}</button>
        <article class="card" aria-live="polite" id="verdict"></article>
        <ul class="specs" id="facts"></ul>
        <p class="muted src">${t(lang, 'light.ir.note')}</p>
      </div>
    </section>`;

  const canvas = container.querySelector<HTMLCanvasElement>('#light-canvas')!;
  const stage = container.querySelector<HTMLElement>('#light-stage')!;
  const slider = container.querySelector<HTMLInputElement>('#angle')!;
  const playBtn = container.querySelector<HTMLButtonElement>('#play')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let playing = !reduced;
  let w = 0, h = 0, raf = 0, t0 = performance.now();
  let path: Pt[] = [], lens: number[] = [], wallIndex = -1, total = 0;
  let guided = true;

  playBtn.hidden = reduced;
  playBtn.addEventListener('click', () => {
    playing = !playing;
    playBtn.setAttribute('aria-pressed', String(playing));
    playBtn.textContent = t(lang, playing ? 'light.pause' : 'light.play');
    if (playing) { t0 = performance.now(); loop(); }
  });

  const R = () => Math.min(h * 0.13, 60); // core half-height in px
  const left = () => Math.min(90, w * 0.2);

  function compute(): void {
    const entry = Number(slider.value);
    const axis = entryToAxisAngle(entry, N1);
    const trace = traceRay(axis, N1, N2, FIBER_UNITS, 1);
    guided = trace.guided;
    const x0 = left();
    const sx = (w - x0 - 16) / FIBER_UNITS;
    const cy = h / 2;
    path = trace.points.map((p) => ({ x: x0 + p.x * sx, y: cy - p.y * R() }));
    wallIndex = guided ? -1 : path.length - 1;
    if (!guided) {
      // Light leaves the core: Snell gives the direction it takes in the cladding.
      const th2 = refract(trace.incidenceDeg, N1, N2)! * (Math.PI / 180);
      const last = path[path.length - 1];
      const up = last.y < cy ? -1 : 1;
      path.push({ x: last.x + Math.sin(th2) * EXIT_PX, y: last.y + up * Math.cos(th2) * EXIT_PX });
    }
    lens = [0];
    for (let i = 1; i < path.length; i++) lens.push(lens[i - 1] + Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y));
    total = lens[lens.length - 1];

    container.querySelector('#angle-out')!.textContent = `${entry.toFixed(1)}°`;
    container.querySelector('#verdict')!.innerHTML = guided
      ? `<h3>${t(lang, 'light.guided')}</h3><p>${t(lang, 'light.guided.why')}</p>`
      : `<h3>${t(lang, 'light.leak')}</h3><p>${t(lang, 'light.leak.why')}</p>`;
    const f = (k: string, v: string) => `<li>${t(lang, k)}: <b><bdi dir="ltr">${v}</bdi></b></li>`;
    container.querySelector('#facts')!.innerHTML = [
      f('light.n1', N1.toString()), f('light.n2', N2.toString()),
      f('light.critical', `${critical.toFixed(1)}°`),
      f('light.incidence', `${trace.incidenceDeg.toFixed(1)}°`),
      f('light.na', na.toFixed(3)), f('light.accept', `${accept.toFixed(1)}°`),
    ].join('');
  }

  const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  function draw(now: number): void {
    const ctx = canvas.getContext('2d')!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const x0 = left(), cy = h / 2, r = R();
    const core = layerById('core')!.color, clad = layerById('cladding')!.color, coat = layerById('coating')!.color;
    const accent = css('--accent');

    // Layers, from outside in: coating, cladding, core.
    const band = (half: number, color: string, alpha: number) => {
      ctx.globalAlpha = alpha; ctx.fillStyle = color;
      ctx.fillRect(x0, cy - half, w - x0, half * 2);
    };
    band(r * 3.2, coat, 0.35); band(r * 2.2, clad, 0.45); band(r, core, 0.35);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = css('--line'); ctx.lineWidth = 1;
    ctx.beginPath();
    for (const half of [r, r * 2.2, r * 3.2]) {
      ctx.moveTo(x0, cy - half); ctx.lineTo(w, cy - half);
      ctx.moveTo(x0, cy + half); ctx.lineTo(w, cy + half);
    }
    ctx.moveTo(x0, cy - r * 3.2); ctx.lineTo(x0, cy + r * 3.2);
    ctx.stroke();

    // Incoming ray in air, bent at the fiber end.
    const entry = (Number(slider.value) * Math.PI) / 180;
    ctx.strokeStyle = accent; ctx.lineWidth = 2; ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.moveTo(x0 - Math.cos(entry) * 80, cy + Math.sin(entry) * 80);
    ctx.lineTo(x0, cy);
    ctx.stroke();

    // The ray path inside (and out of) the core.
    ctx.globalAlpha = 0.55; ctx.lineWidth = 1.5;
    ctx.beginPath();
    path.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    if (!guided) ctx.setLineDash([6, 5]);
    ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;

    // Light pulses at constant speed.
    const elapsed = playing ? (now - t0) / 1000 : 0;
    const wallDist = wallIndex >= 0 ? lens[wallIndex] : total;
    for (let k = 0; k < PULSES; k++) {
      const s = (elapsed * SPEED + (k * total) / PULSES) % total;
      const p = pointAt(path, lens, s);
      // Leaking light fades after the wall; guided light stays full strength.
      const fade = s <= wallDist ? 1 : Math.max(0, 1 - (s - wallDist) / Math.max(1, total - wallDist));
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 14);
      g.addColorStop(0, accent); g.addColorStop(1, 'transparent');
      ctx.globalAlpha = fade; ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.x, p.y, 14, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function loop(): void {
    cancelAnimationFrame(raf);
    const step = (now: number) => {
      draw(now);
      if (playing) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }

  function resize(): void {
    const rect = stage.getBoundingClientRect();
    w = Math.floor(rect.width); h = Math.floor(rect.height);
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr;
    compute();
    if (playing) loop(); else draw(performance.now());
  }

  slider.addEventListener('input', () => { compute(); if (!playing) draw(performance.now()); });
  const ro = new ResizeObserver(resize);
  ro.observe(stage);

  return () => { cancelAnimationFrame(raf); ro.disconnect(); playing = false; };
}
