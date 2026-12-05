// Quality tiers from PROJECT-PACK §4.11. Pure data + two tiny helpers (no WebGL here).
export type Tier = 'low' | 'medium' | 'high';

export interface TierSettings {
  /** Cap on devicePixelRatio: fewer pixels = faster on weak phones. */
  maxPixelRatio: number;
  /** Glass-like transmission is expensive, so only the High tier uses it. */
  transmission: boolean;
  antialias: boolean;
  /** Radial segments for procedural parts (fiber layers). */
  radialSegments: number;
}

export const TIERS: Record<Tier, TierSettings> = {
  low: { maxPixelRatio: 1.0, transmission: false, antialias: false, radialSegments: 12 },
  medium: { maxPixelRatio: 1.5, transmission: false, antialias: true, radialSegments: 20 },
  high: { maxPixelRatio: 2.0, transmission: true, antialias: true, radialSegments: 32 },
};

const ORDER: Tier[] = ['low', 'medium', 'high'];

export function lowerTier(t: Tier): Tier {
  return ORDER[Math.max(0, ORDER.indexOf(t) - 1)];
}

/** First guess from hardware hints. deviceMemory is missing in Safari/Firefox, so we never rely on it alone. */
export function pickInitialTier(): Tier {
  const cores = navigator.hardwareConcurrency ?? 4;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  if ((mem !== undefined && mem <= 2) || cores <= 2) return 'low';
  if ((mem === undefined || mem >= 8) && cores >= 8) return 'high';
  return 'medium';
}
