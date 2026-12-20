// The one rule of contrast that the browser tests apply to every text: the worst contrast, by WCAG 2.2 (1.4.3), of a text color against every
// color that can be behind it. A backdrop is a list of parts. A part is the straight path between two colors: a plain color is a part from that
// color to itself, a gradient is one part for each two neighboring stops, and a pattern is one part for each of its colors.
//
// A gradient of sRGB colors blends each channel in a straight line, with premultiplied alpha (CSS Color 4, 13.3 and 13.5), so laying a color
// over a part, or a part over a color, gives a part again, from the two ends laid over. Hints and positions change how fast a part is crossed,
// never which colors it holds, so they are left out. Along a part the luminance of WCAG bends one way only, so its lightest color is one of the
// ends and its darkest is found by narrowing in on it.
//
// Everything is inside one function, because the browser tests send it into the page as text.

/** Red, green and blue from 0 to 255, and an alpha from 0 to 1. */
export type Color = readonly [number, number, number, number];
/** The straight path from one color to another. A plain color is a part from that color to itself. */
export type Segment = readonly [Color, Color];

export function contrastMath() {
  const mix = (top: number, below: number, alpha: number): number => top * alpha + below * (1 - alpha);
  // A color over an opaque one.
  const over = (top: Color, below: Color): Color => [mix(top[0], below[0], top[3]), mix(top[1], below[1], top[3]), mix(top[2], below[2], top[3]), 1];
  const between = (from: Color, to: Color, at: number): Color => [mix(to[0], from[0], at), mix(to[1], from[1], at), mix(to[2], from[2], at), 1];
  const linear = (channel: number): number => (channel / 255 <= 0.04045 ? channel / 255 / 12.92 : ((channel / 255 + 0.055) / 1.055) ** 2.4);
  const luminance = (color: Color): number => 0.2126 * linear(color[0]) + 0.7152 * linear(color[1]) + 0.0722 * linear(color[2]);
  const ratio = (one: number, other: number): number => (Math.max(one, other) + 0.05) / (Math.min(one, other) + 0.05);
  const isPlain = ([from, to]: Segment): boolean => from.every((value, index) => value === to[index]);
  // The darkest luminance along an opaque part, narrowed to a span of less than a billionth of the part.
  const darkest = ([from, to]: Segment): number => {
    let [low, high] = [0, 1];
    for (let step = 0; step < 60; step += 1) {
      const [left, right] = [low + (high - low) / 3, high - (high - low) / 3];
      if (luminance(between(from, to, left)) < luminance(between(from, to, right))) {
        high = right;
      } else {
        low = left;
      }
    }
    return Math.min(luminance(between(from, to, low)), luminance(from), luminance(to));
  };
  // The ratio against the color of the part nearest the text in luminance. Null when a text that lets its backdrop show through lies on a gradient.
  const worstOn = (ink: Color, part: Segment): number | null => {
    if (ink[3] < 1) {
      return isPlain(part) ? ratio(luminance(over(ink, part[0])), luminance(part[0])) : null;
    }
    const text = luminance(ink);
    return ratio(text, Math.min(Math.max(text, darkest(part)), Math.max(luminance(part[0]), luminance(part[1]))));
  };
  /** The lowest contrast of a text color against any color of the backdrop. Null when it cannot be measured. */
  const worstRatio = (ink: Color, parts: readonly Segment[]): number | null => {
    const ratios = parts.map((part) => worstOn(ink, part));
    return ratios.some((one) => one === null) ? null : Math.min(...ratios.map((one) => one ?? 0));
  };
  /** Every way a layer can lie over the opaque backdrop below it. Null for a gradient over a gradient, whose colors are not on one path. */
  const compose = (top: readonly Segment[], below: readonly Segment[]): Segment[] | null => {
    const pairs = top.flatMap((upper) => below.map((lower): [Segment, Segment] => [upper, lower]));
    if (pairs.some(([upper, lower]) => !isPlain(upper) && !isPlain(lower))) {
      return null;
    }
    return pairs.map(([upper, lower]): Segment => [over(upper[0], lower[0]), over(upper[1], lower[1])]);
  };
  /** The parts of a gradient: one for each two neighboring stops, or one plain part for a single color. */
  const segmentsOf = (stops: readonly Color[]): Segment[] =>
    stops.flatMap((stop, index): Segment[] => {
      const next = stops[index + 1];
      if (next !== undefined) {
        return [[stop, next]];
      }
      return stops.length === 1 ? [[stop, stop]] : [];
    });
  /** The stop colors of a computed background image, in order. Null for anything but one gradient of sRGB colors blended in sRGB. */
  const stopsOf = (image: string): string[] | null => {
    const calls = [...image.matchAll(/([a-z-]+)\(/g)].map((call) => call[1] ?? '');
    const gradients = calls.filter((call) => /^(repeating-)?(linear|radial|conic)-gradient$/.test(call));
    const others = calls.filter((call) => !gradients.includes(call) && call !== 'rgb' && call !== 'rgba');
    if (gradients.length !== 1 || others.length > 0 || /[\s(,]in\s/.test(image)) {
      return null;
    }
    return [...image.matchAll(/rgba?\([^)]*\)/g)].map((stop) => stop[0]);
  };
  return { over, luminance, worstRatio, compose, segmentsOf, stopsOf };
}

/** The rule of contrast, as the browser tests use it. */
export type ContrastMath = ReturnType<typeof contrastMath>;
