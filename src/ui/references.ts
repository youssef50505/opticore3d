import refs from '../content/references.json';
import { BUDGET_DEFAULTS, LIGHT_DEMO, SPLITTER_LOSS_DB } from '../config/dimensions';
import { esc, labels, pick } from './dom';
import type { Lang } from './i18n';

type Bi = Record<Lang, string>;

export function mountReferences(container: HTMLElement, lang: Lang): void {
  const L = labels('references', lang);
  const items = refs as Array<{ id: string; title: Bi; url?: string }>;

  // Every value flagged `illustrative` in dimensions.ts is listed here automatically.
  const illustrative: Array<[string, number]> = [
    ['n1 (core)', LIGHT_DEMO.n1Core.value],
    ['n2 (cladding)', LIGHT_DEMO.n2Cladding.value],
    ['Splice loss (dB)', BUDGET_DEFAULTS.spliceLossDb.value],
    ['Connector loss (dB)', BUDGET_DEFAULTS.connectorLossDb.value],
    ['Tx power (dBm)', BUDGET_DEFAULTS.txPowerDbm.value],
    ['Rx sensitivity (dBm)', BUDGET_DEFAULTS.rxSensitivityDbm.value],
    ...Object.entries(SPLITTER_LOSS_DB).map(([n, s]) => [`Splitter 1:${n} (dB)`, s.value] as [string, number]),
  ];

  container.innerHTML = `
    <section class="refs">
      <h2>${L.title}</h2>
      <h3>${L.refs}</h3>
      <ul class="reflist">
        ${items
          .map(
            (r) => `<li><code>${r.id}</code> ${esc(pick(r.title, lang))}
              ${r.url ? ` <a href="${r.url}" target="_blank" rel="noopener noreferrer">${L.open}</a>` : ''}</li>`,
          )
          .join('')}
      </ul>
      <h3>${L.illustrative}</h3>
      <p class="muted">${L.illustrativeNote}</p>
      <ul class="specs">${illustrative.map(([k, v]) => `<li>${k}: <b><bdi dir="ltr">${v}</bdi></b></li>`).join('')}</ul>
      <h3>${L.about}</h3>
      <p>${L.aboutText}</p>
      <p>${L.assets}</p>
      <p>${L.privacy}</p>
    </section>`;
}
