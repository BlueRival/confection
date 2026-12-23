// The types of the echart.

import type { Printable } from '../../../shared/printable';

/** A function of the ECharts option, such as a formatter. ECharts gives it its arguments. */
export type OptionFunction = (...args: never[]) => OptionValue | HTMLElement | void;

/** A value of the ECharts option. A typed array holds large data. */
export type OptionValue = Printable | Date | ArrayBufferView | OptionFunction | readonly OptionValue[] | { readonly [key: string]: OptionValue };

/** An object of the ECharts option, whose fields the element reads one at a time. */
export type OptionObject = Record<string, OptionValue>;

/** The table of the data under the chart: its columns and its rows. */
export interface EchartTable {
  columns: string[];
  rows: Array<Array<string | number>>;
}

/** The design tokens the chart reads, as numbers in px and colors as #rrggbb or rgba(...) texts. */
export interface Tokens {
  family: string;
  categorical: string[];
  sequential: string[];
  text: string;
  textSecondary: string;
  inverse: string;
  textInverse: string;
  surface: string;
  sunken: string;
  subtle: string;
  border: string;
  strong: string;
  sizeSm: number;
  sizeMd: number;
  weightMd: number;
  thin: number;
  thick: number;
  s050: number;
  s100: number;
  s150: number;
  s200: number;
  s300: number;
  s400: number;
  radius: number;
  panelRadius: number;
  shadow: string;
  layer: string;
  selected: number;
  hover: number;
  duration: number;
  durationFast: number;
}

/** What the drawing of an option needs besides the option: the tokens, the palette, and the width of the box. */
export interface DrawContext {
  t: Tokens;
  palette: string[];
  boxWidth: number;
}
