import data from '../content/cables.json';
import { esc, labels, pick } from './dom';
import type { Lang } from './i18n';

type Bi = Record<Lang, string>;

export function mountCables(container: HTMLElement, lang: Lang): void {
  const L = labels('cables', lang);
  const families = data.families as Array<{ id: string; name: Bi; use: Bi; diff: Bi; source: string }>;
  const steps = data.process as Array<{ id: string; name: Bi; text: Bi }>;

  container.innerHTML = `
    <section class="cables">
      <h2>${L.title}</h2>
      <p class="muted src">${L.draft}</p>
      <h3>${L.gallery}</h3>
      <div class="cards">
        ${families
          .map(
            (f) => `<article class="card">
              <h4>${esc(pick(f.name, lang))}</h4>
              <p><b>${L.use}:</b> ${esc(pick(f.use, lang))}</p>
              <p><b>${L.diff}:</b> ${esc(pick(f.diff, lang))}</p>
              <p class="muted src">${L.src}: <bdi dir="ltr">${f.source}</bdi></p>
            </article>`,
          )
          .join('')}
      </div>
      <h3>${L.process}</h3>
      <ol class="timeline">
        ${steps.map((s, i) => `<li><span class="step">${i + 1}</span><div><b>${esc(pick(s.name, lang))}</b><br>${esc(pick(s.text, lang))}</div></li>`).join('')}
      </ol>
    </section>`;
}
