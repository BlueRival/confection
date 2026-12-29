// The arithmetic of the color picker: it reads a color code, and turns it into the parts that the reader sets, and back.

/** A color as the parts that the reader sets: the hue in degrees, and the strength, the brightness and the opacity from 0 to 1. */
export interface Shade {
  readonly hue: number;
  readonly strength: number;
  readonly brightness: number;
  readonly opacity: number;
}

/** Red, green and blue from 0 to 255, and the opacity from 0 to 1. */
type Channels = readonly [red: number, green: number, blue: number, opacity: number];

const HEX = /^#?([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/iu;
const RGB = /^rgba?\(([^()]*)\)$/iu;
const FIGURE = /^\d+(?:\.\d+)?%?$/u;

/** The number, or the nearest end of the range when it lies outside. */
export const within = (n: number, low: number, high: number): number => Math.min(Math.max(n, low), high);

function fromHex(code: string): Channels {
  const full = code.length < 6 ? [...code].map((digit) => digit + digit).join('') : code;
  const at = (i: number): number => Number.parseInt(full.slice(i, i + 2), 16);
  return [at(0), at(2), at(4), full.length === 8 ? at(6) / 255 : 1];
}

// One figure of an rgb code: a plain number, or a percentage of the whole.
const figure = (text: string, whole: number): number => (text.endsWith('%') ? (Number(text.slice(0, -1)) / 100) * whole : Number(text));

function fromRgb(inside: string): Channels | null {
  const parts = inside.split(/[\s,/]+/u).filter(Boolean);
  const [red = '', green = '', blue = '', opacity = '1'] = parts;
  if (parts.length < 3 || parts.length > 4 || !parts.every((part) => FIGURE.test(part))) {
    return null;
  }
  const read = [figure(red, 255), figure(green, 255), figure(blue, 255), figure(opacity, 1)] as const;
  return read.slice(0, 3).every((n) => n <= 255) && read[3] <= 1 ? read : null;
}

function channelsOf(text: string): Channels | null {
  const code = text.trim();
  const hex = HEX.exec(code)?.[1];
  if (hex !== undefined) {
    return fromHex(hex);
  }
  const inside = RGB.exec(code)?.[1];
  return inside === undefined ? null : fromRgb(inside);
}

function hueOf([red, green, blue]: Channels, spread: number): number {
  if (spread === 0) {
    return 0;
  }
  const top = Math.max(red, green, blue);
  if (top === red) {
    return (60 * ((green - blue) / spread) + 360) % 360;
  }
  return top === green ? 60 * ((blue - red) / spread) + 120 : 60 * ((red - green) / spread) + 240;
}

/** The parts of a color code: 3, 4, 6 or 8 hex digits with or without the number sign, or an rgb code. Null for a text that is no color. */
export function readColor(text: string): Shade | null {
  const channels = channelsOf(text);
  if (!channels) {
    return null;
  }
  const [red, green, blue, opacity] = channels;
  const top = Math.max(red, green, blue);
  const spread = top - Math.min(red, green, blue);
  return { hue: hueOf(channels, spread), strength: top === 0 ? 0 : spread / top, brightness: top / 255, opacity };
}

const pair = (n: number): string => Math.round(n).toString(16).padStart(2, '0');

/** The hex code of a color: 6 digits, and 8 when it is not fully opaque. */
export function hexOf({ hue, strength, brightness, opacity }: Shade): string {
  const channel = (n: number): string => {
    const k = (n + hue / 60) % 6;
    return pair(255 * brightness * (1 - strength * within(Math.min(k, 4 - k), 0, 1)));
  };
  const last = pair(opacity * 255);
  return `#${channel(5)}${channel(3)}${channel(1)}${last === 'ff' ? '' : last}`;
}

/**
 * The parts for a code that the page set. The parts that the field holds stay when they show that same color: the code alone would lose the hue of
 * a gray and the strength of black, and a page that writes each value back would move the sliders under the hand of the user.
 */
export const partsFor = (read: Shade | null, held: Shade): Shade | null => (read && hexOf(read) === hexOf(held) ? held : read);

/** How far an arrow key moves the color in the area: along its strength, and along its brightness. Null for another key. */
export function stepOf(key: string, isLarge: boolean): readonly [strength: number, brightness: number] | null {
  const step = isLarge ? 0.1 : 0.01;
  const steps: Partial<Record<string, readonly [number, number]>> = {
    ArrowLeft: [-step, 0],
    ArrowRight: [step, 0],
    ArrowUp: [0, step],
    ArrowDown: [0, -step],
  };
  return steps[key] ?? null;
}
