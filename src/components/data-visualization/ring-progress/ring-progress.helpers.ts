import type { RingSize } from './ring-progress.types';

// Ring diameter and stroke width in px, by size.
export const SIZES: Readonly<Record<string, RingSize>> = { sm: { d: 64, stroke: 8 }, md: { d: 96, stroke: 10 }, lg: { d: 136, stroke: 12 } };
export const DEFAULT_SIZE: RingSize = { d: 96, stroke: 10 };
