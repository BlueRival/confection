// One entry of the legend. `slot` (1 to 8) is the categorical color, and defaults to the item's position. `shape` is square (default),
// dot, line, triangle, diamond. `tone: 'neutral'` draws the neutral color.
export interface LegendItem {
  key: string;
  label: string;
  slot?: number;
  shape?: 'square' | 'dot' | 'line' | 'triangle' | 'diamond';
  tone?: 'neutral';
  value?: string;
}

export interface SeriesToggleDetail {
  key: string | null;
  visible: boolean;
  hidden: string[];
}
