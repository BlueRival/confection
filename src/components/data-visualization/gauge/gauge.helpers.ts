import type { ChartTone } from '../../../shared/setting-types';

export const RADIUS: { readonly [size: string]: number | undefined; readonly md: number } = { sm: 96, md: 136, lg: 180 };
export const THICKNESS: { readonly [size: string]: number | undefined; readonly md: number } = { sm: 14, md: 20, lg: 26 };
export const SIDE = 44;
export const TOP = 14;
export const BELOW = 34;
export const GAP = 2;
const TONES: readonly ChartTone[] = ['good', 'caution', 'bad', 'neutral'];
// The tone a band is drawn with: one that is not known is neutral.
export const toneNamed = (name: string | undefined): ChartTone => TONES.find((tone) => tone === name) ?? 'neutral';
