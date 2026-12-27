// From places on the globe to places in the drawing.
import type { Place } from './region-map.types';

export type Point = readonly [x: number, y: number];
export type Projection = (place: Place) => Point;

const RADIANS = Math.PI / 180;
// The numbers of the Equal Earth projection (Savric, Patterson and Jenny, 2018), which keeps areas true to each other.
const [A1, A2, A3, A4] = [1.340264, -0.081106, 0.000893, 0.003796] as const;
const M = Math.sqrt(3) / 2;
// A map wider than this shows the world, or a large part of it.
const WIDE = 180;

function equalEarth([longitude, latitude]: Point): Point {
  const t = Math.asin(M * Math.sin(latitude * RADIANS));
  const t2 = t * t;
  const t6 = t2 * t2 * t2;
  const x = (longitude * RADIANS * Math.cos(t)) / (M * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2)));
  return [x, -t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2))];
}

/** The lowest and the highest of some values. */
export const extent = (values: readonly number[]): Point =>
  values.reduce<Point>(([low, high], value) => [Math.min(low, value), Math.max(high, value)], [Infinity, -Infinity]);

// The part of the globe without any of these longitudes ends where the map begins, so a country on both sides of the date line stays in one piece.
function firstLongitude(longitudes: readonly number[]): number {
  const sorted = [...new Set(longitudes)].toSorted((a, b) => a - b);
  const [first = 0] = sorted;
  const gaps = sorted.map((one, i) => ({ after: (sorted[i + 1] ?? first + 360) - one, next: sorted[i + 1] ?? first }));
  return gaps.reduce((widest, gap) => (gap.after > widest.after ? gap : widest), { after: 0, next: first }).next;
}

/** The projection for a map of these places. A country is drawn with its longitudes as close together as they are at its middle. */
export function projectionFor(places: readonly Place[]): Projection {
  const [west, east] = extent(places.map(([longitude]) => longitude));
  const start = firstLongitude(places.map(([longitude]) => longitude));
  const turned = (longitude: number): number => (longitude < start ? longitude + 360 : longitude);
  const width = extent(places.map(([longitude]) => turned(longitude)));
  if (width[1] - width[0] > WIDE) {
    return ([longitude, latitude]) => equalEarth([longitude - (west + east) / 2, latitude]);
  }
  const [south, north] = extent(places.map(([, latitude]) => latitude));
  const narrow = Math.max(0.2, Math.cos(((south + north) / 2) * RADIANS));
  return ([longitude, latitude]) => [turned(longitude) * narrow * RADIANS, -latitude * RADIANS];
}
