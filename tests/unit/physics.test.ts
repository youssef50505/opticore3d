import { describe, expect, it } from 'vitest';
import { acceptanceAngle, criticalAngle, entryToAxisAngle, numericalAperture, refract, traceRay } from '../../src/physics/snell';
import { powerBudget, type BudgetInput } from '../../src/physics/powerBudget';
import { ATTENUATION_DB_PER_KM, BUDGET_DEFAULTS, LIGHT_DEMO } from '../../src/config/dimensions';

const n1 = LIGHT_DEMO.n1Core.value;
const n2 = LIGHT_DEMO.n2Cladding.value;

describe('snell', () => {
  it('critical angle = arcsin(n2/n1)', () => {
    expect(criticalAngle(1.48, 1.46)).toBeCloseTo(80.6, 1);
  });
  it('rejects n1 <= n2', () => {
    expect(() => criticalAngle(1.46, 1.46)).toThrow();
    expect(() => criticalAngle(1.4, 1.5)).toThrow();
  });
  it('numerical aperture and acceptance angle', () => {
    expect(numericalAperture(1.48, 1.46)).toBeCloseTo(0.2425, 3);
    expect(acceptanceAngle(1.48, 1.46)).toBeCloseTo(14.0, 1);
  });
  it('refract returns null when total reflection', () => {
    expect(refract(85, 1.48, 1.46)).toBeNull();
    expect(refract(0, 1.48, 1.46)).toBeCloseTo(0, 10);
  });
});

describe('traceRay', () => {
  it('axis angle 0: straight, guided', () => {
    const r = traceRay(0, n1, n2, 10);
    expect(r.guided).toBe(true);
    expect(r.points).toHaveLength(2);
  });
  it('axis angle 90: leaves at once', () => {
    const r = traceRay(90, n1, n2, 10);
    expect(r.guided).toBe(false);
    expect(r.reason).toBe('below-critical-angle');
  });
  it('exactly critical angle counts as guided', () => {
    const axis = 90 - criticalAngle(n1, n2);
    expect(traceRay(axis, n1, n2, 50).guided).toBe(true);
  });
  it('just beyond critical leaks and stops at the wall', () => {
    const axis = 90 - criticalAngle(n1, n2) + 0.5;
    const r = traceRay(axis, n1, n2, 50);
    expect(r.guided).toBe(false);
    expect(r.points.at(-1)!.y).toBeCloseTo(1, 6);
  });
  it('guided ray bounces between the walls', () => {
    const r = traceRay(5, n1, n2, 100);
    expect(r.guided).toBe(true);
    const ys = r.points.slice(1, -1).map((p) => p.y);
    expect(ys.length).toBeGreaterThan(2);
    ys.forEach((y, k) => expect(y).toBeCloseTo(k % 2 === 0 ? 1 : -1, 9));
  });
  it('rejects bad angles', () => {
    expect(() => traceRay(-1, n1, n2, 10)).toThrow();
    expect(() => traceRay(91, n1, n2, 10)).toThrow();
  });
});

describe('powerBudget', () => {
  const base: BudgetInput = {
    lengthKm: 10,
    attenuationDbPerKm: ATTENUATION_DB_PER_KM[1310].value,
    spliceCount: 0,
    spliceLossDb: BUDGET_DEFAULTS.spliceLossDb.value,
    connectorCount: 0,
    connectorLossDb: BUDGET_DEFAULTS.connectorLossDb.value,
    splitterLossDb: 0,
    txPowerDbm: BUDGET_DEFAULTS.txPowerDbm.value,
    rxSensitivityDbm: BUDGET_DEFAULTS.rxSensitivityDbm.value,
  };

  it('report example: 10 km at 1310 nm = 3.5 dB', () => {
    expect(powerBudget(base).fiberLossDb).toBeCloseTo(3.5, 10);
  });
  it('1550 nm: 0.22 dB/km', () => {
    const r = powerBudget({ ...base, attenuationDbPerKm: ATTENUATION_DB_PER_KM[1550].value });
    expect(r.fiberLossDb).toBeCloseTo(2.2, 10);
  });
  it('adds splices, connectors, splitter; computes margin', () => {
    const r = powerBudget({ ...base, spliceCount: 4, connectorCount: 2, splitterLossDb: 10.5 });
    expect(r.totalLossDb).toBeCloseTo(3.5 + 0.4 + 1 + 10.5, 10);
    expect(r.receivedPowerDbm).toBeCloseTo(3 - 15.4, 10);
    expect(r.marginDb).toBeCloseTo(-12.4 + 27, 10);
    expect(r.works).toBe(true);
  });
  it('fails when margin is negative', () => {
    expect(powerBudget({ ...base, lengthKm: 100 }).works).toBe(false);
  });
  it('rejects invalid input', () => {
    expect(() => powerBudget({ ...base, lengthKm: -1 })).toThrow();
    expect(() => powerBudget({ ...base, lengthKm: NaN })).toThrow();
  });
});

describe('entry angle from air', () => {
  it('bends toward the axis', () => {
    expect(entryToAxisAngle(10, n1, 1)).toBeLessThan(10);
    expect(entryToAxisAngle(0, n1, 1)).toBe(0);
  });
  it('acceptance angle is exactly where guiding stops', () => {
    const acc = acceptanceAngle(n1, n2);
    expect(traceRay(entryToAxisAngle(acc - 0.05, n1), n1, n2, 50).guided).toBe(true);
    expect(traceRay(entryToAxisAngle(acc + 0.05, n1), n1, n2, 50).guided).toBe(false);
  });
});
