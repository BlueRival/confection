import type { StateTile } from './choropleth-map.types';

// The 50 US states as [name, abbreviation, column, row] on a grid of 12 columns and 8 rows. West is on the
// left and north is at the top. The grid approximates where each state lies; it is not a boundary map.
const PLACES: ReadonlyArray<readonly [string, string, number, number]> = [
  ['Maine', 'ME', 10, 0],
  ['Alaska', 'AK', 0, 0],
  ['Wisconsin', 'WI', 5, 1],
  ['Vermont', 'VT', 9, 1],
  ['New Hampshire', 'NH', 10, 1],
  ['Washington', 'WA', 0, 2],
  ['Idaho', 'ID', 1, 2],
  ['Montana', 'MT', 2, 2],
  ['North Dakota', 'ND', 3, 2],
  ['Minnesota', 'MN', 4, 2],
  ['Illinois', 'IL', 5, 2],
  ['Michigan', 'MI', 6, 2],
  ['New York', 'NY', 8, 2],
  ['Massachusetts', 'MA', 9, 2],
  ['Oregon', 'OR', 0, 3],
  ['Nevada', 'NV', 1, 3],
  ['Wyoming', 'WY', 2, 3],
  ['South Dakota', 'SD', 3, 3],
  ['Iowa', 'IA', 4, 3],
  ['Indiana', 'IN', 5, 3],
  ['Ohio', 'OH', 6, 3],
  ['Pennsylvania', 'PA', 7, 3],
  ['New Jersey', 'NJ', 8, 3],
  ['Connecticut', 'CT', 9, 3],
  ['Rhode Island', 'RI', 10, 3],
  ['California', 'CA', 0, 4],
  ['Utah', 'UT', 1, 4],
  ['Colorado', 'CO', 2, 4],
  ['Nebraska', 'NE', 3, 4],
  ['Missouri', 'MO', 4, 4],
  ['Kentucky', 'KY', 5, 4],
  ['West Virginia', 'WV', 6, 4],
  ['Virginia', 'VA', 7, 4],
  ['Maryland', 'MD', 8, 4],
  ['Delaware', 'DE', 9, 4],
  ['Arizona', 'AZ', 1, 5],
  ['New Mexico', 'NM', 2, 5],
  ['Kansas', 'KS', 3, 5],
  ['Arkansas', 'AR', 4, 5],
  ['Tennessee', 'TN', 5, 5],
  ['North Carolina', 'NC', 6, 5],
  ['South Carolina', 'SC', 7, 5],
  ['Oklahoma', 'OK', 3, 6],
  ['Louisiana', 'LA', 4, 6],
  ['Mississippi', 'MS', 5, 6],
  ['Alabama', 'AL', 6, 6],
  ['Georgia', 'GA', 7, 6],
  ['Hawaii', 'HI', 0, 7],
  ['Texas', 'TX', 3, 7],
  ['Florida', 'FL', 8, 7],
];

export const STATES: StateTile[] = PLACES.map(([name, abbr, col, row]) => ({ name, abbr, col, row }));

export const COLS = 12;
export const ROWS = 8;
export const MAX_CELL = 60;
export const MAX_BINS = 6;
// Steps of the sequential blue ramp for 1 to 6 classes, spread evenly from light to dark.
export const STEPS: Readonly<Record<number, readonly number[] | undefined>> = {
  1: [5],
  2: [3, 7],
  3: [2, 5, 8],
  4: [2, 4, 6, 8],
  5: [1, 3, 5, 7, 9],
  6: [1, 3, 4, 6, 7, 9],
};

// Row by row, west to east: the order of the arrow keys.
export const READING: StateTile[] = [...STATES].toSorted((a, b) => a.row - b.row || a.col - b.col);
export const BY_NAME: StateTile[] = [...STATES].toSorted((a, b) => a.name.localeCompare(b.name));
