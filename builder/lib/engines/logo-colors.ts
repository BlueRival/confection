// The key colors in the colors of a picture, decided without a file. An SVG is read for its fill, stroke, and stop-color values. The colors are clustered in OKLab and the clusters that carry the brand are returned, strongest first.
import { converter } from 'culori';
import { rgbToHex } from './color.ts';

/** A color of an image or of a file, with how much it counts: its 0 to 255 channels, and its weight. */
export type Sample = { readonly r: number; readonly g: number; readonly b: number; readonly weight: number };
/** A cluster of colors in OKLab: how many samples it holds, and its center. */
type Cluster = { n: number; l: number; a: number; b: number };
/** A key color of a logo: its hex, and its share of the chromatic samples. */
export type LogoColor = { readonly hex: string; readonly share: number };

const toOklab = converter('oklab');
const toRgb = converter('rgb');

const MIN_CHROMA = 0.04;
const MERGE_DISTANCE = 0.07;
const MIN_SHARE = 0.03;
const MAX_CLUSTERS = 6;

const NAMED_COLORS: Readonly<Record<string, string>> = {
  black: '#000000',
  white: '#FFFFFF',
  red: '#FF0000',
  green: '#008000',
  blue: '#0000FF',
  yellow: '#FFFF00',
  cyan: '#00FFFF',
  aqua: '#00FFFF',
  magenta: '#FF00FF',
  fuchsia: '#FF00FF',
  orange: '#FFA500',
  purple: '#800080',
  pink: '#FFC0CB',
  gray: '#808080',
  grey: '#808080',
  silver: '#C0C0C0',
  maroon: '#800000',
  navy: '#000080',
  olive: '#808000',
  teal: '#008080',
  lime: '#00FF00',
  brown: '#A52A2A',
};

// A color written as hex or rgb(), or null.
function parseLiteral(text: string): number[] | null {
  const hex = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.exec(text);
  if (hex) {
    const digits = hex[1] ?? '';
    const h = digits.length === 3 ? [...digits].map((c) => c + c).join('') : digits;
    return [0, 2, 4].map((i) => Number.parseInt(h.slice(i, i + 2), 16));
  }
  const rgb = /^rgb\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*\)$/.exec(text);
  if (rgb) {
    return rgb.slice(1, 4).map((v) => Math.min(255, Number(v)));
  }
  return null;
}

// A color written as hex, rgb(), or one of the named colors, or null.
function parseColor(text: string): number[] | null {
  const named = NAMED_COLORS[text.toLowerCase()];
  return parseLiteral(named ?? text);
}

// Every fill, stroke, and stop-color value counts once per occurrence.
/** The colors that the text of an SVG names. */
export function svgSamples(text: string): Sample[] {
  const pattern = /(?:fill|stroke|stop-color)\s*[=:]\s*["']?\s*(#[0-9a-fA-F]{3,6}\b|rgb\(\s*\d+[\s,]+\d+[\s,]+\d+\s*\)|[a-zA-Z]+)/g;
  const counts = new Map<string, number>();
  for (const m of text.matchAll(pattern)) {
    const rgb = parseColor(m[1] ?? '');
    if (rgb) {
      counts.set(rgb.join(','), (counts.get(rgb.join(',')) ?? 0) + 1);
    }
  }
  return [...counts].map(([key, weight]) => {
    const [r = 0, g = 0, b = 0] = key.split(',').map(Number);
    return { r, g, b, weight };
  });
}

function mergeClusters(clusters: readonly Cluster[]): Cluster[] {
  const merged: Cluster[] = [];
  for (const c of [...clusters].toSorted((p, q) => q.n - p.n)) {
    const m = merged.find((k) => Math.hypot(k.l - c.l, k.a - c.a, k.b - c.b) < MERGE_DISTANCE);
    if (!m) {
      merged.push({ ...c });
      continue;
    }
    const total = m.n + c.n;
    for (const axis of ['l', 'a', 'b'] as const) {
      m[axis] = (m[axis] * m.n + c[axis] * c.n) / total;
    }
    m.n = total;
  }
  return merged;
}

const byte = (v: number): number => Math.min(255, Math.max(0, Math.round(v * 255)));

/** A picture as its pixels, row by row: 3 channels for each, or 4 with how opaque it is. */
export type Pixels = { readonly w: number; readonly h: number; readonly bpp: number; readonly data: Uint8Array | Uint8ClampedArray };
/** A pixel that is less opaque than this has no color of the logo. */
const MIN_ALPHA = 200;
/** A large picture is read on a grid of about this many pixels. */
const TARGET_SAMPLES = 60000;

/** The colors of a picture, each with the same weight. */
export function pixelSamples({ w, h, bpp, data }: Pixels): Sample[] {
  const step = Math.max(1, Math.floor(Math.sqrt((w * h) / TARGET_SAMPLES)));
  const samples: Sample[] = [];
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const at = (y * w + x) * bpp;
      if (bpp === 3 || (data[at + 3] ?? 0) >= MIN_ALPHA) {
        samples.push({ r: data[at] ?? 0, g: data[at + 1] ?? 0, b: data[at + 2] ?? 0, weight: 1 });
      }
    }
  }
  return samples;
}

// Bins the chromatic samples in OKLab, merges bins that are close, and scores each cluster by share times chroma.
// The share is the cluster's part of all chromatic samples.
/** The key colors of the samples, strongest first. */
export function clusterColors(samples: readonly Sample[]): LogoColor[] {
  const bins = new Map<string, Cluster>();
  let total = 0;
  for (const s of samples) {
    const lab = toOklab({ mode: 'rgb', r: s.r / 255, g: s.g / 255, b: s.b / 255 });
    if (Math.hypot(lab.a, lab.b) < MIN_CHROMA) {
      continue;
    }
    total += s.weight;
    const key = [Math.round(lab.l / 0.06), Math.round(lab.a / 0.03), Math.round(lab.b / 0.03)].join(',');
    const e = bins.get(key) ?? { n: 0, l: 0, a: 0, b: 0 };
    e.n += s.weight;
    e.l += lab.l * s.weight;
    e.a += lab.a * s.weight;
    e.b += lab.b * s.weight;
    bins.set(key, e);
  }
  const clusters = [...bins.values()].map((e) => ({ n: e.n, l: e.l / e.n, a: e.a / e.n, b: e.b / e.n }));
  return mergeClusters(clusters)
    .map((c) => ({ ...c, share: c.n / total, chroma: Math.hypot(c.a, c.b) }))
    .filter((c) => c.share >= MIN_SHARE)
    .toSorted((p, q) => q.share * q.chroma - p.share * p.chroma)
    .slice(0, MAX_CLUSTERS)
    .map((c) => {
      const rgb = toRgb({ mode: 'oklab', l: c.l, a: c.a, b: c.b });
      return { hex: rgbToHex([byte(rgb.r), byte(rgb.g), byte(rgb.b)]), share: c.share };
    });
}

/** The key colors of the samples of a logo. A logo with no colored area that is large enough throws. */
export function logoColors(samples: readonly Sample[]): LogoColor[] {
  const clusters = clusterColors(samples);
  if (clusters.length === 0) {
    throw new Error('The logo has no colored area that is large enough to serve as a key color. List the key colors in seeds.keys instead.');
  }
  return clusters;
}
