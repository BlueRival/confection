// The drawing of a map: its outlines, its cities, and the parts far away in frames of their own under the rest.
import { boxesTouch } from '../../../shared/label-boxes';
import type { Box } from '../../../shared/label-boxes';
import { extent, projectionFor } from './region-map.projection';
import type { Point, Projection } from './region-map.projection';
import type { DrawnCity, DrawnFrame, DrawnMap, DrawnRegion, MapBox, MapFeature, MapFile, Place } from './region-map.types';

// The distance of the outlines from the edge of the drawing, which leaves room for the line around a region.
const EDGE = 3;
// The space around the frames of the parts far away, and the share of the height that they take at most.
const GAP = 12;
const FRAME_SHARE = 0.22;

const outlinesOf = ({ geometry }: MapFeature): readonly (readonly (readonly Place[])[])[] => {
  if (geometry.type === 'Point') {
    return [];
  }
  return geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
};

const textOfPoint = ([x, y]: Point): string => `${Math.round(x * 10) / 10},${Math.round(y * 10) / 10}`;

const sizeOf = ([x, y]: readonly [Point, Point]): number => (x[1] - x[0]) * (y[1] - y[0]);

// The middle of the largest outline of a region.
function middleOf(rings: readonly (readonly Point[])[]): Point {
  const boxes = rings.map((ring) => [extent(ring.map(([x]) => x)), extent(ring.map(([, y]) => y))] as const);
  const nowhere: readonly [Point, Point] = [
    [0, 0],
    [0, 0],
  ];
  const [x, y] = boxes.reduce((largest, box) => (sizeOf(box) >= sizeOf(largest) ? box : largest), nowhere);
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

// A city without its name yet, and the part of the drawing, from left to right, that its name must stay in.
type Mark = Omit<DrawnCity, 'label'> & { bounds: Point };

// Gives each city its name where it covers no mark and no other name. The largest cities come first, and one without room keeps its mark alone.
function withLabels(cities: readonly Mark[]): DrawnCity[] {
  const taken: Box[] = cities.map(({ x, y }) => ({ x0: x - 4, y0: y - 4, x1: x + 4, y1: y + 4 }));
  return cities.map(({ bounds, ...city }) => {
    const size = city.name.length * LETTER;
    for (const { dx, dy, anchor, from } of LABEL_PLACES) {
      const [x, y] = [city.x + dx, city.y + dy];
      const box = { x0: x + from * size, y0: y - 10, x1: x + (from + 1) * size, y1: y + 3 };
      if (box.x0 >= bounds[0] && box.x1 <= bounds[1] && !taken.some((one) => boxesTouch(one, box, 0))) {
        taken.push(box);
        return { ...city, label: { x, y, anchor } };
      }
    }
    return { ...city, label: null };
  });
}

// A part of the map: how large it is drawn, and where a place lies in it.
interface Part {
  width: number;
  height: number;
  at: Projection;
}

// The places as large as the width and the height allow.
function fit(places: readonly Place[], width: number, height: number): Part {
  const project = projectionFor(places);
  const points = places.map(project);
  const [left, right] = extent(points.map(([x]) => x));
  const [top, bottom] = extent(points.map(([, y]) => y));
  const scale = Math.min((width - 2 * EDGE) / (right - left || 1), (height - 2 * EDGE) / (bottom - top || 1));
  return {
    width: (right - left) * scale + 2 * EDGE,
    height: (bottom - top) * scale + 2 * EDGE,
    at: (place) => {
      const [x, y] = project(place);
      return [EDGE + (x - left) * scale, EDGE + (y - top) * scale];
    },
  };
}

const moved =
  ({ at }: Part, dx: number, dy: number): Projection =>
  (place) => {
    const [x, y] = at(place);
    return [x + dx, y + dy];
  };

const holds = ([west, south, east, north]: MapBox, [x, y]: Place): boolean =>
  y >= south && y <= north && (west <= east ? x >= west && x <= east : x >= west || x <= east);

// The parts far away stand in a row under the rest, each in a frame.
function framesOf(parts: readonly Part[], top: number): { frame: DrawnFrame; at: Projection }[] {
  return parts.map((part, i) => {
    const x = parts.slice(0, i).reduce((sum, { width }) => sum + width + GAP, 0) + 0.5;
    return { frame: { x, y: top + 0.5, width: part.width, height: part.height }, at: moved(part, x, top + 0.5) };
  });
}

interface Layout {
  height: number;
  frames: readonly DrawnFrame[];
  at: Projection;
  // The left and the right edge of the part that holds a place.
  boundsAt: (place: Place) => Point;
}

// Where each place lies: in the frame of the box that holds it, or else in the main part.
function layoutOf(places: readonly Place[], insets: readonly MapBox[], width: number, tallest: number): Layout {
  const boxes = insets.filter((box) => places.some((place) => holds(box, place)));
  const main = places.filter((place) => !boxes.some((box) => holds(box, place)));
  if (boxes.length === 0 || main.length === 0) {
    const part = fit(places, width, tallest);
    return { height: part.height, frames: [], at: moved(part, (width - part.width) / 2, 0), boundsAt: () => [0, width] };
  }
  const room = tallest * FRAME_SHARE;
  const each = (width - 1 - (boxes.length - 1) * GAP) / boxes.length;
  const parts = boxes.map((box) =>
    fit(
      places.filter((place) => holds(box, place)),
      each,
      room,
    ),
  );
  const part = fit(main, width, tallest - room - GAP - 2);
  const frames = framesOf(parts, part.height + GAP);
  const inFrame = (place: Place): (typeof frames)[number] | undefined => frames[boxes.findIndex((box) => holds(box, place))];
  const inMain = moved(part, (width - part.width) / 2, 0);
  return {
    height: part.height + GAP + Math.max(...parts.map(({ height }) => height)) + 1,
    frames: frames.map(({ frame }) => frame),
    at: (place) => (inFrame(place)?.at ?? inMain)(place),
    boundsAt: (place) => {
      const frame = inFrame(place)?.frame;
      return frame ? [frame.x, frame.x + frame.width] : [0, width];
    },
  };
}

/** Draws a map as large as the width and the greatest height allow. */
export function drawMap(map: MapFile, { width, tallest, cities }: { width: number; tallest: number; cities: number }): DrawnMap {
  const shapes = map.features.map((feature) => ({ feature, outlines: outlinesOf(feature) })).filter(({ outlines }) => outlines.length > 0);
  const places = shapes.flatMap(({ outlines }) => outlines.flatMap(([outer = []]) => outer));
  if (places.length === 0 || width <= 2 * EDGE) {
    return { height: 0, frames: [], regions: [], cities: [] };
  }
  const { height, frames, at, boundsAt } = layoutOf(places, map.insets ?? [], width, tallest);
  const regions = shapes.map(({ feature: { properties }, outlines }): DrawnRegion => {
    const rings = outlines.map((outline) => outline.map((ring) => ring.map(at)));
    const lines = rings.flat().map((ring) => `M${ring.map(textOfPoint).join('L')}Z`);
    return { id: String(properties.id), name: properties.name, path: lines.join(''), middle: middleOf(rings.flatMap(([outer = []]) => [outer])) };
  });
  const marks = largestCities(map, cities).map(({ properties, place }) => {
    const [x, y] = at(place);
    return { id: String(properties.id), name: properties.name, x, y, bounds: boundsAt(place) };
  });
  return {
    height: Math.ceil(height),
    frames,
    regions: regions.toSorted((one, other) => one.name.localeCompare(other.name)),
    cities: withLabels(marks),
  };
}

/** The largest cities of a map, the largest first. */
export function largestCities(map: MapFile, count: number): readonly { properties: MapFeature['properties']; place: Place }[] {
  return map.features
    .flatMap(({ properties, geometry }) => (geometry.type === 'Point' ? [{ properties, place: geometry.coordinates }] : []))
    .toSorted((one, other) => (other.properties.population ?? 0) - (one.properties.population ?? 0))
    .slice(0, Math.max(0, count));
}
