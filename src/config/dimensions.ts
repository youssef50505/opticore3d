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
