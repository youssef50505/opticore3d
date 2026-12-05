import raw from '../content/layers.json';
import { FIBER_REAL } from './dimensions';
import type { Lang } from '../ui/i18n';

export type Mode = 'fiber' | 'cable';

export interface LayerSpec { key: string; value: number; unit: string; source: string }

export interface LayerInfo {
  id: string;
  kind: Mode;
  name: Record<Lang, string>;
  function: Record<Lang, string>;
  color: string;
  specs: LayerSpec[];
  sources: string[];
}

type RawSpec = { key: string; ref: keyof typeof FIBER_REAL };

// Numbers are never typed in the JSON: they are looked up in dimensions.ts so every
// number has exactly one place to change and one source id.
export const LAYERS: LayerInfo[] = (raw as unknown as Array<Omit<LayerInfo, 'specs'> & { specs: RawSpec[] }>).map(
  (l) => ({
    ...l,
    specs: l.specs.map((s) => ({
      key: s.key,
      value: FIBER_REAL[s.ref].value,
      unit: 'µm',
      source: FIBER_REAL[s.ref].source,
    })),
  }),
);

export const layersFor = (mode: Mode): LayerInfo[] => LAYERS.filter((l) => l.kind === mode);
export const layerById = (id: string): LayerInfo | undefined => LAYERS.find((l) => l.id === id);
