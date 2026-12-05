import colors from '../content/colors.json';
import { applySwatches, labels } from './dom';
import type { Lang } from './i18n';

const MAX_FIBER = 144;
const PER_TUBE = 12;

/** Fiber n (1-based) sits in tube ceil(n/12), at position ((n-1) mod 12)+1. Colors repeat every 12. */
export function locate(n: number): { tube: number; position: number } {
  return { tube: Math.ceil(n / PER_TUBE), position: ((n - 1) % PER_TUBE) + 1 };
}

const colorOf = (position: number) => colors[position - 1];

export function mountColors(container: HTMLElement, lang: Lang): void {
  const L = labels('colors', lang);
  const name = (c: (typeof colors)[number]) => `${c[lang]} <small class="muted" lang="${lang === 'ar' ? 'en' : 'ar'}">${c[lang === 'ar' ? 'en' : 'ar']}</small>`;

  container.innerHTML = `
    <section class="colors">
      <h2>${L.title}</h2>
      <p class="muted">${L.intro}</p>
      <label class="field">${L.number}
        <input id="fnum" type="number" inputmode="numeric" min="1" max="${MAX_FIBER}" step="1" value="1" />
      </label>
      <div id="found" class="card" aria-live="polite"></div>
      <p class="muted">${L.rule}</p>
      <p class="muted src">${L.verify}</p>
      <h3>${L.table}</h3>
      <ol class="palette">
        ${colors.map((c) => `<li><span class="swatch big" data-color="${c.hex}" aria-hidden="true"></span> ${c.id}. ${name(c)}</li>`).join('')}
      </ol>
    </section>`;
  applySwatches(container);

  const input = container.querySelector<HTMLInputElement>('#fnum')!;
  const found = container.querySelector<HTMLElement>('#found')!;
  const update = () => {
    const n = Number(input.value);
    if (!Number.isInteger(n) || n < 1 || n > MAX_FIBER) { found.textContent = L.invalid; return; }
    const { tube, position } = locate(n);
    const fiber = colorOf(position);
    const tubeColor = colorOf(((tube - 1) % PER_TUBE) + 1);
    found.innerHTML = `
      <p><b>${L.position.replace('{f}', String(position)).replace('{t}', String(tube))}</b></p>
      <div class="pair">
        <div><span class="swatch big" data-color="${tubeColor.hex}" aria-hidden="true"></span> ${L.tubeColor}: <b>${name(tubeColor)}</b></div>
        <div><span class="swatch big" data-color="${fiber.hex}" aria-hidden="true"></span> ${L.fiberColor}: <b>${name(fiber)}</b></div>
      </div>`;
    applySwatches(found);
  };
  input.addEventListener('input', update);
  update();
}
