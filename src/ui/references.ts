import refs from '../content/references.json';
import { BUDGET_DEFAULTS, LIGHT_DEMO, SPLITTER_LOSS_DB } from '../config/dimensions';
import { esc, labels, pick } from './dom';
import type { Lang } from './i18n';

type Bi = Record<Lang, string>;

export function mountReferences(container: HTMLElement, lang: Lang): void {
  const L = labels('references', lang);
  const items = refs as Array<{ id: string; title: Bi; url?: string }>;

  // Every value flagged `illustrative` in dimensions.ts is listed here automatically.
  const illustrative: Array<[string, string, number]> = [
    ['معامل انكسار القلب (n1)', 'Core refractive index (n1)', LIGHT_DEMO.n1Core.value],
    ['معامل انكسار الغلاف (n2)', 'Cladding refractive index (n2)', LIGHT_DEMO.n2Cladding.value],
    ['فقد الوصلة (dB)', 'Splice loss (dB)', BUDGET_DEFAULTS.spliceLossDb.value],
    ['فقد الموصل (dB)', 'Connector loss (dB)', BUDGET_DEFAULTS.connectorLossDb.value],
    ['قدرة الإرسال (dBm)', 'Transmit power (dBm)', BUDGET_DEFAULTS.txPowerDbm.value],
    ['حساسية المستقبل (dBm)', 'Receiver sensitivity (dBm)', BUDGET_DEFAULTS.rxSensitivityDbm.value],
    ...Object.entries(SPLITTER_LOSS_DB).map(([n, s]) => [`فقد المقسّم 1:${n} (dB)`, `Splitter 1:${n} loss (dB)`, s.value] as [string, string, number]),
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
      <ul class="specs">${illustrative.map(([ar, en, value]) => `<li>${lang === 'ar' ? ar : en}: <b><bdi dir="ltr">${value}</bdi></b></li>`).join('')}</ul>
      <h3>${L.about}</h3>
      <p>${L.aboutText}</p>
      <p>${L.assets}</p>
      <p>${L.privacy}</p>
    </section>`;
}
