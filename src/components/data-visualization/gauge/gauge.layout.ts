// Where the parts of the dial go in the width there is. The dial is as large as its labels allow. The number stands inside the arc, smaller when it has to be,
// and the name of the band stands below the dial when both do not fit inside.
import { ASCENT, AXIS_GLYPH, FONT, textWidth } from '../../../shared/chart-parts/chart-parts.labels';
import { BELOW, RADIUS, THICKNESS, TOP } from './gauge.helpers';

/** A label at an edge of a band: its text, and its angle from the right end of the dial, in radians. */
export interface EdgeLabel {
  readonly text: string;
  readonly angle: number;
  readonly end: boolean;
}
export interface GaugeInput {
  /** The width of the drawing, or 0 before it is known. */
  readonly width: number;
  readonly size: string;
  readonly edges: readonly EdgeLabel[];
  readonly reading: string;
  /** The name of the band that holds the value, when there are bands. */
  readonly name?: string;
}
export interface GaugeLayout {
  readonly radius: number;
  readonly thickness: number;
  readonly height: number;
  /** The size of the number in pixels, when it has to be smaller than its type. */
  readonly readingSize?: number;
  /** How far the number and the name of the band stand above the center of the dial. Below it is negative. */
  readonly readingUp: number;
  readonly nameUp: number;
}

/** How far a label stands from the arc. */
export const EDGE_SPACE = 10;
const READING_FONT = 32;
const NAME_FONT = 14;
const SMALLEST_READING = 12;
const SMALLEST_RADIUS = 24;
const THINNEST = 8;
/** The space between a text inside the dial and the arc. */
const CLEAR = 4;
/** The space between a label and the side of the box. A percent sign or a W is wider than the measure of a text, which takes up most of it. */
const SIDE = 8;
const LINE = 22;
/** How far the texts stand above the center: the lower one, and the number when the name is below it. */
const LOW = 4;
const HIGH = 26;

interface InnerText {
  readonly text: string;
  readonly font: number;
  readonly up: number;
}
const fitsInside = (inner: number, { text, font, up }: InnerText): boolean =>
  Math.hypot(textWidth(text, font, AXIS_GLYPH) / 2, up + font * ASCENT) + CLEAR <= inner;

// The largest radius that keeps a label inside the drawing.
const roomFor =
  (width: number) =>
  ({ text, angle, end }: EdgeLabel): number => {
    const label = textWidth(text, FONT, AXIS_GLYPH) + SIDE;
    const cos = Math.abs(Math.cos(angle));
    return end || cos <= 0.25 ? (width - label) / 2 : (width / 2 - label) / cos - EDGE_SPACE;
  };

const smallerReading = (inner: number, text: string): number =>
  Array.from({ length: READING_FONT - SMALLEST_READING }, (_, i) => READING_FONT - i).find((font) => fitsInside(inner, { text, font, up: LOW })) ??
  SMALLEST_READING;

export function layoutOf({ width, size, edges, reading, name }: GaugeInput): GaugeLayout {
  const full = RADIUS[size] ?? RADIUS.md;
  const radius = width ? Math.max(SMALLEST_RADIUS, Math.min(full, ...edges.map(roomFor(width)))) : full;
  const thickness = Math.max(THINNEST, ((THICKNESS[size] ?? THICKNESS.md) * radius) / full);
  const height = Math.round(radius + TOP + BELOW);
  const inner = radius - thickness;
  const up = name === undefined ? LOW : HIGH;
  const both = [{ text: reading, font: READING_FONT, up }, ...(name === undefined ? [] : [{ text: name, font: NAME_FONT, up: LOW }])];
  if (both.every((text) => fitsInside(inner, text))) {
    return { radius, thickness, height, readingUp: up, nameUp: LOW };
  }
  return {
    radius,
    thickness,
    height: height + (name === undefined ? 0 : LINE),
    readingSize: smallerReading(inner, reading),
    readingUp: LOW,
    nameUp: -(BELOW + LINE - CLEAR - LOW),
  };
}
