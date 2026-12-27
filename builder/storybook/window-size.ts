// How large the window of a sample may be, and where its edge is while a person moves it. Decided here, without a page.

/** The place of a window: the width of the column of text it is in, the width of the page, and the size it has when nobody has changed it. */
export interface Place {
  readonly column: number;
  readonly page: number;
}
export interface Size {
  readonly width: number;
  readonly height: number;
}

export const SMALLEST: Size = { width: 240, height: 96 };
const TALLEST = 2400;
/** What stays free at both sides of the page. */
const MARGIN = 20;
const STEP = 10;
const LARGE_STEP = 100;

const between = (value: number, least: number, most: number): number => Math.round(Math.min(Math.max(value, least), most));

/** The largest size of a window in this place. */
export const largest = ({ column, page }: Place): Size => ({ width: Math.max(column, page - 2 * MARGIN), height: TALLEST });

/** The size nearest to the wanted one that a window in this place can have. */
export function allowed(wanted: Size, place: Place): Size {
  const most = largest(place);
  return { width: between(wanted.width, SMALLEST.width, most.width), height: between(wanted.height, SMALLEST.height, most.height) };
}

/** How far a window reaches out of its column on the left. It stays in the middle of the column when it is wider than that. */
export const outset = (width: number, { column }: Place): number => Math.max(0, (width - column) / 2);

/** The width that puts the right edge of a window at this distance from the left edge of its column. */
export const widthAt = (edge: number, { column }: Place): number => (edge <= column ? edge : column + 2 * (edge - column));

/** What a key changes on an edge: the arrows move it, in larger steps with the Shift key. Any other key changes nothing. */
export function stepOf(key: string, isLarge: boolean): Size | undefined {
  const step = isLarge ? LARGE_STEP : STEP;
  const steps: Readonly<Record<string, Size>> = {
    ArrowRight: { width: step, height: 0 },
    ArrowLeft: { width: -step, height: 0 },
    ArrowDown: { width: 0, height: step },
    ArrowUp: { width: 0, height: -step },
  };
  return steps[key];
}
