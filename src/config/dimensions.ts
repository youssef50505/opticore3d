// All engineering numbers live here. Each one has a `source` id that must exist in
// src/content/references.json (added in the references stage). `illustrative: true` means
// "demo value, check the manufacturer datasheet" and is labelled as such in the UI.

export interface Sourced<T> {
  value: T;
  source: string;
  illustrative?: boolean;
}

/** Real single-mode fiber (ITU-T G.652). Diameters in micrometres (µm). */
export const FIBER_REAL = {
  coreDiameterUm: { value: 8.2, source: 'corning-os2' } as Sourced<number>,
  modeFieldDiameterUm: { value: 9.2, source: 'corning-os2' } as Sourced<number>,
  claddingDiameterUm: { value: 125, source: 'corning-os2' } as Sourced<number>,
  coatingDiameterUm: { value: 250, source: 'corning-os2' } as Sourced<number>,
};

/** Display ratios Core:Cladding:Coating (PROJECT-PACK §4.2). Exaggerated so all 3 layers show. */
export const FIBER_DISPLAY_RATIO = { core: 1, cladding: 3, coating: 5 } as const;

/** Light demo refractive indices. Exaggerated vs reality so total reflection is easy to see. */
export const LIGHT_DEMO = {
  n1Core: { value: 1.48, source: 'illustrative', illustrative: true } as Sourced<number>,
  n2Cladding: { value: 1.46, source: 'illustrative', illustrative: true } as Sourced<number>,
};

/** Fiber attenuation in dB/km (report example uses these values). */
export const ATTENUATION_DB_PER_KM: Record<1310 | 1550, Sourced<number>> = {
  1310: { value: 0.35, source: 'hengtong-report' },
  1550: { value: 0.22, source: 'hengtong-report' },
};

/** Power-budget defaults. All illustrative, editable in the calculator. */
export const BUDGET_DEFAULTS = {
  spliceLossDb: { value: 0.1, source: 'illustrative', illustrative: true } as Sourced<number>,
  connectorLossDb: { value: 0.5, source: 'illustrative', illustrative: true } as Sourced<number>,
  txPowerDbm: { value: 3, source: 'illustrative', illustrative: true } as Sourced<number>,
  rxSensitivityDbm: { value: -27, source: 'illustrative', illustrative: true } as Sourced<number>,
};

/** Approximate splitter insertion loss (dB) by split ratio 1:N. Illustrative (PROJECT-PACK §6.2). */
export const SPLITTER_LOSS_DB: Record<number, Sourced<number>> = {
  2: { value: 3.5, source: 'illustrative', illustrative: true },
  4: { value: 7, source: 'illustrative', illustrative: true },
  8: { value: 10.5, source: 'illustrative', illustrative: true },
  16: { value: 14, source: 'illustrative', illustrative: true },
  32: { value: 17, source: 'illustrative', illustrative: true },
};

/** Scene layout numbers (display only, no physics). Cable scene: 1 unit = 1 mm. */
export const EXPLODE = {
  /** Shift along the cable axis at explode = 1, per layer (mm). Outer layers slide out first-to-last. */
  cable: { sheath: 160, aramid: 110, waterblock: 60, buffertube: 0, fiber: -60, frp: -120 } as Record<string, number>,
  /** Inner layers start moving first (rank 0 = first). */
  cableRank: { frp: 0, fiber: 1, buffertube: 2, waterblock: 3, aramid: 4, sheath: 5 } as Record<string, number>,
  /** Fiber scene units: shift of each layer at explode = 1. */
  fiber: { core: 0, cladding: 9, coating: 18 } as Record<string, number>,
  fiberRank: { core: 0, cladding: 1, coating: 2 } as Record<string, number>,
  /** Delay between layers, as a fraction of the slider (PROJECT-PACK §4.8: 8%). */
  stagger: 0.08,
};

/** Fiber model (display ratio 1:3:5 from FIBER_DISPLAY_RATIO). Length in display units. */
export const FIBER_MODEL = { length: 24 };
