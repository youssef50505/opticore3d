import quiz from '../content/quiz.json';
import { esc, labels, pick } from './dom';
import type { Lang } from './i18n';

type Bi = Record<Lang, string>;
interface Question { q: Bi; options: Bi[]; answer: number; explain: Bi; sources: string[] }
const QUESTIONS = quiz as Question[];

// Nothing is stored: score lives only in this function while the page is open.
export function mountQuiz(container: HTMLElement, lang: Lang): void {
  const L = labels('quiz', lang);
  let index = 0;
  let score = 0;

  function showQuestion(): void {
    const q = QUESTIONS[index];
    container.innerHTML = `
      <section class="quiz">
        <h2>${L.title}</h2>
        <p class="muted">${L.question} ${index + 1} ${L.of} ${QUESTIONS.length}</p>
        <progress max="${QUESTIONS.length}" value="${index}" aria-label="${L.question} ${index + 1} ${L.of} ${QUESTIONS.length}"></progress>
        <fieldset class="q">
          <legend>${esc(pick(q.q, lang))}</legend>
          ${q.options
            .map(
              (o, i) => `<label class="opt"><input type="radio" name="opt" value="${i}"> <span>${esc(pick(o, lang))}</span></label>`,
            )
            .join('')}
        </fieldset>
        <button id="check" class="primary" disabled>${L.check}</button>
        <div id="feedback" class="card" aria-live="polite" hidden></div>
      </section>`;

    const check = container.querySelector<HTMLButtonElement>('#check')!;
    container.querySelectorAll<HTMLInputElement>('input[name=opt]').forEach((r) =>
      r.addEventListener('change', () => { check.disabled = false; }),
    );
    check.addEventListener('click', () => {
      const chosen = Number(container.querySelector<HTMLInputElement>('input[name=opt]:checked')!.value);
      const ok = chosen === q.answer;
      if (ok) score++;
      container.querySelectorAll<HTMLInputElement>('input[name=opt]').forEach((r) => (r.disabled = true));
      container.querySelectorAll<HTMLElement>('.opt').forEach((el, i) => {
        if (i === q.answer) el.classList.add('right');
        else if (i === chosen) el.classList.add('wrong');
      });
      check.hidden = true;
      const fb = container.querySelector<HTMLElement>('#feedback')!;
      fb.hidden = false;
      const last = index === QUESTIONS.length - 1;
      fb.innerHTML = `<p><b>${ok ? '✔ ' + L.correct : '✖ ' + L.wrong}</b></p><p>${esc(pick(q.explain, lang))}</p>
        <button id="next" class="primary">${last ? L.finish : L.next}</button>`;
      fb.querySelector('#next')!.addEventListener('click', () => {
        if (last) showResult(); else { index++; showQuestion(); }
      });
      fb.querySelector<HTMLButtonElement>('#next')!.focus();
    });
  }

  function showResult(): void {
    const pct = score / QUESTIONS.length;
    container.innerHTML = `
      <section class="quiz">
        <h2>${L.title}</h2>
        <div class="card" aria-live="polite">
          <p>${L.score}: <b><bdi dir="ltr">${score} / ${QUESTIONS.length}</bdi></b></p>
          <p>${pct >= 0.8 ? L.great : pct >= 0.5 ? L.ok : L.low}</p>
          <button id="retry" class="primary">${L.retry}</button>
        </div>
        <p class="muted src">${L.nosave}</p>
      </section>`;
    container.querySelector('#retry')!.addEventListener('click', () => { index = 0; score = 0; showQuestion(); });
  }

  showQuestion();
}
