import type { OptionObject, Tokens } from './echart.types';

// Every key with this name holds a color: color, itemStyle.color, lineStyle.color, areaStyle.color, and label colors.
const COLOR_KEYS = ['color'];

export const CATEGORICAL = [1, 2, 3, 4, 5, 6, 7, 8];
export const SEQUENTIAL = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export const list = <Item>(v: Item | Item[]): Item[] => {
  if (Array.isArray(v)) {
    return v;
  }
  return v ? [v] : [];
};

// True for a plain object: one made by an object literal or JSON, not an array, a class instance, or a typed array.
export const isPlain = <Value>(v: Value): v is Value & OptionObject =>
  typeof v === 'object' && v !== null && Object.getPrototypeOf(v) === Object.prototype;

// True for any object that is not an array, so its fields can be read.
export const isRecord = <Value>(v: Value): v is Value & OptionObject => typeof v === 'object' && v !== null && !Array.isArray(v);

// A value as an object whose fields can be read: the value itself when it is an object, else an empty object.
export const rec = <Value>(v: Value): OptionObject => (isRecord(v) ? v : {});

const canvas = typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d');

// Turns any CSS color the browser understands into #rrggbb or rgba(...), which ECharts can parse.
export const normalize = (value: string): string => {
  if (!canvas) {
    return value;
  }
  // A value the browser cannot read leaves the drawing color as it was: black, the color restore() returns to.
  canvas.save();
  canvas.fillStyle = value;
  const color = String(canvas.fillStyle);
  canvas.restore();
  return color;
};

// The width of a text in the legend type (a font of the theme), measured on the page's own drawing surface.
export const legendTextWidth = (text: string, t: Tokens): number => {
  if (!canvas) {
    return String(text).length * t.sizeSm * 0.6;
  }
  canvas.font = `${t.weightMd} ${t.sizeSm}px ${t.family}`;
  return canvas.measureText(String(text)).width;
};

// Returns a color at the given opacity.
export const withAlpha = (value: string, alpha: number): string => {
  const c = normalize(value);
  if (!c.startsWith('#')) {
    return c;
  }
  const n = parseInt(c.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
};

// What begin makes of a value: the value itself, or the empty copy that the loop fills.
type Copied<Value> = Value | OptionObject | Array<Copied<Value>>;
type Copy<Value> = { kind: 'list'; src: readonly Value[]; dst: Array<Copied<Value>> } | { kind: 'object'; src: OptionObject; dst: OptionObject };

// A copy of one value, to be filled by the loop of stripColors: an empty list or object for a list of objects or an object, or the value itself.
// An array of numbers or of [x, y] pairs is data. It holds no color setting, so it is not copied.
function begin<Value>(value: Value, pending: Array<Copy<Value>>): Copied<Value> {
  if (Array.isArray(value)) {
    const items: Value[] = value;
    const first = items[0];
    if (!items.length || typeof first !== 'object' || Array.isArray(first) || first === null) {
      return value;
    }
    const dst: Array<Copied<Value>> = [];
    pending.push({ kind: 'list', src: items, dst });
    return dst;
  }
  if (isPlain(value)) {
    const dst: OptionObject = {};
    pending.push({ kind: 'object', src: value, dst });
    return dst;
  }
  return value;
}

// Removes every color key from the option, copying objects and leaving large numeric data arrays as they are. The copy is made with a stack of
// the objects still to copy, so a deep option needs no recursion. `found` tells whether anything was removed.
export function stripColors<Node>(node: Node): { value: Copied<Node>; found: boolean } {
  const pending: Array<Copy<Node>> = [];
  const value = begin(node, pending);
  let found = false;
  for (let job = pending.pop(); job; job = pending.pop()) {
    if (job.kind === 'list') {
      job.src.forEach((item, i) => {
        job.dst[i] = begin(item, pending);
      });
    } else {
      for (const [key, child] of Object.entries(job.src)) {
        if (COLOR_KEYS.includes(key)) {
          found = true;
          continue;
        }
        job.dst[key] = begin(child, pending);
      }
    }
  }
  return { value, found };
}
