import { ATTENUATION_DB_PER_KM, BUDGET_DEFAULTS, SPLITTER_LOSS_DB } from '../config/dimensions';
import { powerBudget } from '../physics/powerBudget';
import { applySwatches, labels } from './dom';
import type { Lang } from './i18n';

const fmt = (n: number) => n.toFixed(2);

export function mountCalculator(container: HTMLElement, lang: Lang): void {
  const L = labels('calculator', lang);
  const note = `<small class="muted">${L.illustrative}</small>`;
  const num = (id: string, label: string, value: number, step: string, min = '0', illustrative = false) => `
    <label class="field">${label}
      <input id="${id}" type="number" inputmode="decimal" min="${min}" step="${step}" value="${value}" />
      ${illustrative ? note : ''}
    </label>`;

  container.innerHTML = `
    <section class="calc">
      <h2>${L.title}</h2>
      <p class="muted">${L.intro}</p>
      <form class="form" id="calc-form" novalidate>
        ${num('length', L.length, 10, '0.1')}
        <label class="field">${L.wavelength}
          <select id="wl"><option value="1310">1310</option><option value="1550">1550</option></select>
          <small class="muted" id="atten"></small>
        </label>
        ${num('splices', L.splices, 2, '1')}
        ${num('connectors', L.connectors, 2, '1')}
        <label class="field">${L.splitter}
          <select id="splitter">
            <option value="0">${L.none}</option>
            ${Object.keys(SPLITTER_LOSS_DB).map((n) => `<option value="${n}" ${n === '8' ? 'selected' : ''}>1:${n}</option>`).join('')}
          </select>
          ${note}
        </label>
        ${num('tx', L.tx, BUDGET_DEFAULTS.txPowerDbm.value, '0.5', '-100', true)}
        ${num('rx', L.rx, BUDGET_DEFAULTS.rxSensitivityDbm.value, '0.5', '-100', true)}
        ${num('spliceLoss', L.spliceLoss, BUDGET_DEFAULTS.spliceLossDb.value, '0.01', '0', true)}
        ${num('connLoss', L.connLoss, BUDGET_DEFAULTS.connectorLossDb.value, '0.01', '0', true)}
      </form>
      <div class="card" id="result" aria-live="polite"></div>
      <p class="muted src">${L.formula}</p>
    </section>`;
  applySwatches(container);

  const $ = <T extends HTMLElement>(id: string) => container.querySelector<T>('#' + id)!;
  const val = (id: string) => Number($<HTMLInputElement>(id).value);

  function update(): void {
    const wl = Number($<HTMLSelectElement>('wl').value) as 1310 | 1550;
    const att = ATTENUATION_DB_PER_KM[wl];
    $('atten').textContent = `${L.attenNote} ${att.value} dB/km (${att.source})`;
    const splitterKey = Number($<HTMLSelectElement>('splitter').value);
    const inputs = [val('length'), val('splices'), val('connectors'), val('tx'), val('rx'), val('spliceLoss'), val('connLoss')];
    const bad = inputs.some((v) => !Number.isFinite(v)) || val('length') < 0 || val('splices') < 0 || val('connectors') < 0 ||
      !Number.isInteger(val('splices')) || !Number.isInteger(val('connectors')) ||
      val('spliceLoss') < 0 || val('connLoss') < 0 || $<HTMLInputElement>('length').value === '';
    const out = $('result');
    if (bad) { out.innerHTML = `<p>${L.invalid}</p>`; return; }

    const r = powerBudget({
      lengthKm: val('length'),
      attenuationDbPerKm: att.value,
      spliceCount: Math.round(val('splices')),
      spliceLossDb: val('spliceLoss'),
      connectorCount: Math.round(val('connectors')),
      connectorLossDb: val('connLoss'),
      splitterLossDb: splitterKey ? SPLITTER_LOSS_DB[splitterKey].value : 0,
      txPowerDbm: val('tx'),
      rxSensitivityDbm: val('rx'),
    });
    const row = (k: string, v: string) => `<tr${k === 'total' ? ' class="total"' : ''}><th scope="row">${L[k]}</th><td><bdi dir="ltr">${v}</bdi></td></tr>`;
    out.innerHTML = `
      <table class="results"><tbody>
        ${row('fiber', `${fmt(r.fiberLossDb)} dB`)}
        ${row('spl', `${fmt(r.spliceLossDb)} dB`)}
        ${row('con', `${fmt(r.connectorLossDb)} dB`)}
        ${row('sp', `${fmt(r.splitterLossDb)} dB`)}
        ${row('total', `<b>${fmt(r.totalLossDb)} dB</b>`)}
        ${row('received', `${fmt(r.receivedPowerDbm)} dBm`)}
        ${row('margin', `${fmt(r.marginDb)} dB`)}
      </tbody></table>
      <p class="verdict ${r.works ? 'ok' : 'bad'}"><b>${r.works ? '✔ ' + L.works : '✖ ' + L.fails}</b></p>`;
  }

  container.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', update));
  update();
}
