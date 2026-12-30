/** What an entry draws beside its label: a swatch of a color, or the symbol of a node, a connector, a group or a step of a diagram. */
export type LegendSymbol = 'color' | 'node' | 'connector' | 'group' | 'step';

/**
 * One entry of a legend. `slot` is the chart color from 1 to 8, or a severity level. `color` is a palette color name. `shape` is the shape of
 * a swatch (square, dot, line, triangle, diamond) or of a node (box, pill, diamond, cylinder, tube, document, stack, note). `icon` is an icon
 * of the library: the mark of a swatch, or the icon in a node. `section` is the title of the section that the entry stands in.
 */
export interface LegendItem {
  readonly label: string;
  /** The name of the entry in `hidden` and in the event. Without it, the label. */
  readonly key?: string;
  readonly value?: string;
  readonly section?: string;
  readonly slot?: number | string;
  readonly color?: string;
  /** Draws the neutral color in place of a chart color. */
  readonly tone?: 'neutral';
  readonly symbol?: LegendSymbol;
  readonly shape?: 'square' | 'dot' | 'line' | 'triangle' | 'diamond' | 'box' | 'pill' | 'cylinder' | 'tube' | 'document' | 'stack' | 'note';
  readonly icon?: string;
  /** How much a node stands out. */
  readonly emphasis?: 'none' | 'strong' | 'quiet';
  /** The line of a connector. */
  readonly line?: 'solid' | 'dashed' | 'dotted';
  /** Which ends of a connector have an arrowhead. */
  readonly arrows?: 'end' | 'start' | 'both' | 'none';
  /** Whether the path of a connector carries anything. */
  readonly state?: 'open' | 'closed' | 'broken';
  /** The border of a group. */
  readonly border?: 'solid' | 'dashed';
}

// An entry as it is drawn: the same fields, read from the `items` setting or from a tag, where every value is text.
export interface LegendEntry {
  readonly label: string;
  readonly key?: string;
  readonly value?: string;
  readonly section?: string;
  readonly slot?: number | string;
  readonly color?: string;
  readonly tone?: string;
  readonly symbol?: string;
  readonly shape?: string;
  readonly icon?: string;
  readonly emphasis?: string;
  readonly line?: string;
  readonly arrows?: string;
  readonly state?: string;
  readonly border?: string;
}

/** The detail of the event of a legend with entries to press: the entry (null for Show all), whether it shows now, and every hidden key. */
export interface SeriesToggleDetail {
  key: string | null;
  visible: boolean;
  hidden: string[];
}
