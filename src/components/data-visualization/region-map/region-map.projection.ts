// From places on the globe to places in the drawing.
import { boxesTouch } from '../../../shared/label-boxes';
import type { Box } from '../../../shared/label-boxes';
import type { DrawnCity, DrawnMap, DrawnRegion, MapFeature, MapFile, Place } from './region-map.types';

type Point = readonly [x: number, y: number];
type Projection = (place: Place) => Point;

const RADIANS = Math.PI / 180;
// The numbers of the Equal Earth projection (Savric, Patterson and Jenny, 2018), which keeps areas true to each other.
const [A1, A2, A3, A4] = [1.340264, -0.081106, 0.000893, 0.003796] as const;
const M = Math.sqrt(3) / 2;
// A map wider than this shows the world, or a large part of it.
const WIDE = 180;
// The distance of the outlines from the edge of the drawing, which leaves room for the line around a region.
const EDGE = 3;

function equalEarth([longitude, latitude]: Point): Point {
  const t = Math.asin(M * Math.sin(latitude * RADIANS));
  const t2 = t * t;
  const t6 = t2 * t2 * t2;
  const x = (longitude * RADIANS * Math.cos(t)) / (M * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2)));
  return [x, -t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2))];
}

const outlinesOf = ({ geometry }: MapFeature): readonly (readonly (readonly Place[])[])[] => {
  if (geometry.type === 'Point') {
    return [];
  }
  return geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
};

const extent = (values: readonly number[]): Point =>
  values.reduce<Point>(([low, high], value) => [Math.min(low, value), Math.max(high, value)], [Infinity, -Infinity]);

// The part of the globe without any of these longitudes ends where the map begins, so a country on both sides of the date line stays in one piece.
function firstLongitude(longitudes: readonly number[]): number {
  const sorted = [...new Set(longitudes)].toSorted((a, b) => a - b);
  const [first = 0] = sorted;
  const gaps = sorted.map((one, i) => ({ after: (sorted[i + 1] ?? first + 360) - one, next: sorted[i + 1] ?? first }));
  return gaps.reduce((widest, gap) => (gap.after > widest.after ? gap : widest), { after: 0, next: first }).next;
}

// A country is drawn with its longitudes as close together as they are at its middle.
function projectionFor(places: readonly Place[]): Projection {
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

const textOfPoint = ([x, y]: Point): string => `${Math.round(x * 10) / 10},${Math.round(y * 10) / 10}`;

// The middle of the largest outline of a region.
function middleOf(rings: readonly (readonly Point[])[]): Point {
  const boxes = rings.map((ring) => [extent(ring.map(([x]) => x)), extent(ring.map(([, y]) => y))] as const);
  const size = ([x, y]: readonly [Point, Point]): number => (x[1] - x[0]) * (y[1] - y[0]);
  const nowhere: readonly [Point, Point] = [
    [0, 0],
    [0, 0],
  ];
  const [x, y] = boxes.reduce((largest, box) => (size(box) >= size(largest) ? box : largest), nowhere);
  return [(x[0] + x[1]) / 2, (y[0] + y[1]) / 2];
}

// The places for the name of a city, the best one first.
const LABEL_PLACES = [
  { dx: 7, dy: 4, anchor: 'start', from: 0 },
  { dx: -7, dy: 4, anchor: 'end', from: -1 },
  { dx: 0, dy: -10, anchor: 'middle', from: -0.5 },
  { dx: 0, dy: 17, anchor: 'middle', from: -0.5 },
] as const;
const LETTER = 7;

// Gives each city its name where it covers no mark and no other name. The largest cities come first, and one without room keeps its mark alone.
function withLabels(cities: readonly Omit<DrawnCity, 'label'>[], width: number): DrawnCity[] {
  const taken: Box[] = cities.map(({ x, y }) => ({ x0: x - 4, y0: y - 4, x1: x + 4, y1: y + 4 }));
  return cities.map((city) => {
    const size = city.name.length * LETTER;
    for (const { dx, dy, anchor, from } of LABEL_PLACES) {
      const [x, y] = [city.x + dx, city.y + dy];
      const box = { x0: x + from * size, y0: y - 10, x1: x + (from + 1) * size, y1: y + 3 };
      if (box.x0 >= 0 && box.x1 <= width && !taken.some((one) => boxesTouch(one, box, 0))) {
        taken.push(box);
        return { ...city, label: { x, y, anchor } };
      }
    }
    return { ...city, label: null };
  });
}

/** Draws a map as large as the width and the greatest height allow. */
export function drawMap(map: MapFile, { width, tallest, cities }: { width: number; tallest: number; cities: number }): DrawnMap {
  const shapes = map.features.map((feature) => ({ feature, outlines: outlinesOf(feature) })).filter(({ outlines }) => outlines.length > 0);
  const places = shapes.flatMap(({ outlines }) => outlines.flatMap(([outer = []]) => outer));
  if (places.length === 0 || width <= 2 * EDGE) {
    return { height: 0, regions: [], cities: [] };
  }
  const project = projectionFor(places);
  const points = places.map(project);
  const [left, right] = extent(points.map(([x]) => x));
  const [top, bottom] = extent(points.map(([, y]) => y));
  const scale = Math.min((width - 2 * EDGE) / (right - left || 1), (tallest - 2 * EDGE) / (bottom - top || 1));
  const indent = (width - (right - left) * scale) / 2;
  const at: Projection = (place) => {
    const [x, y] = project(place);
    return [indent + (x - left) * scale, EDGE + (y - top) * scale];
  };
  const regions = shapes.map(({ feature: { properties }, outlines }): DrawnRegion => {
    const rings = outlines.map((outline) => outline.map((ring) => ring.map(at)));
    return {
      id: String(properties.id),
      name: properties.name,
      path: rings
        .flat()
        .map((ring) => `M${ring.map(textOfPoint).join('L')}Z`)
        .join(''),
      middle: middleOf(rings.flatMap(([outer = []]) => [outer])),
    };
  });
  return {
    height: Math.ceil((bottom - top) * scale + 2 * EDGE),
    regions: regions.toSorted((one, other) => one.name.localeCompare(other.name)),
    cities: withLabels(
      largestCities(map, cities).map(({ properties, place }) => {
        const [x, y] = at(place);
        return { id: String(properties.id), name: properties.name, x, y };
      }),
      width,
    ),
  };
}

/** The largest cities of a map, the largest first. */
export function largestCities(map: MapFile, count: number): readonly { properties: MapFeature['properties']; place: Place }[] {
  return map.features
    .flatMap(({ properties, geometry }) => (geometry.type === 'Point' ? [{ properties, place: geometry.coordinates }] : []))
    .toSorted((one, other) => (other.properties.population ?? 0) - (one.properties.population ?? 0))
    .slice(0, Math.max(0, count));
}
