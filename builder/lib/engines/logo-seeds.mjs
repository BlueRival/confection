// Key colors of a logo. A PNG is decoded with zlib. An SVG is read for its fill, stroke, and stop-color values.
// The colors are clustered in OKLab and the clusters that carry the brand are returned, strongest first.
import { inflateSync } from 'node:zlib';
import { converter } from 'culori';
import { rgbToHex } from './color.mjs';

const toOklab = converter('oklab');
const toRgb = converter('rgb');

const MIN_ALPHA = 200;
const MIN_CHROMA = 0.04;
const MERGE_DISTANCE = 0.07;
const MIN_SHARE = 0.03;
const MAX_CLUSTERS = 6;
const TARGET_SAMPLES = 60000;
const PNG_SIGNATURE = '89504e470d0a1a0a';

const NAMED_COLORS = {
  black: '#000000', white: '#FFFFFF', red: '#FF0000', green: '#008000', blue: '#0000FF', yellow: '#FFFF00',
  cyan: '#00FFFF', aqua: '#00FFFF', magenta: '#FF00FF', fuchsia: '#FF00FF', orange: '#FFA500', purple: '#800080',
  pink: '#FFC0CB', gray: '#808080', grey: '#808080', silver: '#C0C0C0', maroon: '#800000', navy: '#000080',
  olive: '#808000', teal: '#008080', lime: '#00FF00', brown: '#A52A2A',
};

const UNSUPPORTED = 'Logo colors need an SVG or an 8-bit RGB or RGBA PNG without interlacing. Supply an SVG or convert the PNG.';

function paeth(a, b, c) {
  const pa = Math.abs(b - c);
  const pb = Math.abs(a - c);
  const pc = Math.abs(a + b - 2 * c);
  if (pa <= pb && pa <= pc) return a;
  return pb <= pc ? b : c;
}

function unfilter(raw, w, h, bpp) {
  const stride = w * bpp;
  const out = Buffer.alloc(h * stride);
  for (let y = 0; y < h; y++) {
    const filter = raw[y * (stride + 1)];
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? out[y * stride + x - bpp] : 0;
      const b = y > 0 ? out[(y - 1) * stride + x] : 0;
      const c = x >= bpp && y > 0 ? out[(y - 1) * stride + x - bpp] : 0;
      let v = line[x];
      if (filter === 1) v += a;
      else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) v += paeth(a, b, c);
      out[y * stride + x] = v & 255;
    }
  }
  return out;
}

export function decodePng(buf) {
  let p = 8;
  let header;
  const idat = [];
  while (p + 12 <= buf.length) {
    const len = buf.readUInt32BE(p);
    const type = buf.toString('ascii', p + 4, p + 8);
    const data = buf.subarray(p + 8, p + 8 + len);
    if (type === 'IHDR') header = { w: data.readUInt32BE(0), h: data.readUInt32BE(4), depth: data[8], type: data[9], interlace: data[12] };
    if (type === 'IDAT') idat.push(data);
    p += 12 + len;
  }
  if (!header || header.depth !== 8 || header.interlace !== 0 || (header.type !== 6 && header.type !== 2)) throw new Error(UNSUPPORTED);
  const bpp = header.type === 6 ? 4 : 3;
  return { w: header.w, h: header.h, bpp, data: unfilter(inflateSync(Buffer.concat(idat)), header.w, header.h, bpp) };
}

// Samples of an image as { r, g, b, weight } with 0 to 255 channels. Large images are sampled on a grid.
function pngSamples(buf) {
  const img = decodePng(buf);
  const step = Math.max(1, Math.floor(Math.sqrt((img.w * img.h) / TARGET_SAMPLES)));
  const samples = [];
  for (let y = 0; y < img.h; y += step) {
    for (let x = 0; x < img.w; x += step) {
      const i = (y * img.w + x) * img.bpp;
      if (img.bpp === 4 && img.data[i + 3] < MIN_ALPHA) continue;
      samples.push({ r: img.data[i], g: img.data[i + 1], b: img.data[i + 2], weight: 1 });
    }
  }
  return samples;
}

function parseColor(text) {
  const hex = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.exec(text);
  if (hex) {
    const h = hex[1].length === 3 ? [...hex[1]].map((c) => c + c).join('') : hex[1];
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  }
  const rgb = /^rgb\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*\)$/.exec(text);
  if (rgb) return rgb.slice(1, 4).map((v) => Math.min(255, Number(v)));
  const named = NAMED_COLORS[text.toLowerCase()];
  return named ? parseColor(named) : null;
}

// Every fill, stroke, and stop-color value counts once per occurrence.
function svgSamples(text) {
  const pattern = /(?:fill|stroke|stop-color)\s*[=:]\s*["']?\s*(#[0-9a-fA-F]{3,6}\b|rgb\(\s*\d+[\s,]+\d+[\s,]+\d+\s*\)|[a-zA-Z]+)/g;
  const counts = new Map();
  for (const m of text.matchAll(pattern)) {
    const rgb = parseColor(m[1]);
    if (rgb) counts.set(rgb.join(','), (counts.get(rgb.join(',')) ?? 0) + 1);
  }
  return [...counts].map(([key, weight]) => {
    const [r, g, b] = key.split(',').map(Number);
    return { r, g, b, weight };
  });
}

function mergeClusters(clusters) {
  const merged = [];
  for (const c of [...clusters].sort((p, q) => q.n - p.n)) {
    const m = merged.find((k) => Math.hypot(k.l - c.l, k.a - c.a, k.b - c.b) < MERGE_DISTANCE);
    if (!m) {
      merged.push({ ...c });
      continue;
    }
    const total = m.n + c.n;
    for (const axis of ['l', 'a', 'b']) m[axis] = (m[axis] * m.n + c[axis] * c.n) / total;
    m.n = total;
  }
  return merged;
}

// Bins the chromatic samples in OKLab, merges bins that are close, and scores each cluster by share times chroma.
// The share is the cluster's part of all chromatic samples.
export function clusterColors(samples) {
  const bins = new Map();
  let total = 0;
  for (const s of samples) {
    const lab = toOklab({ mode: 'rgb', r: s.r / 255, g: s.g / 255, b: s.b / 255 });
    if (Math.hypot(lab.a, lab.b) < MIN_CHROMA) continue;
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
    .sort((p, q) => q.share * q.chroma - p.share * p.chroma)
    .slice(0, MAX_CLUSTERS)
    .map((c) => {
      const rgb = toRgb({ mode: 'oklab', l: c.l, a: c.a, b: c.b });
      return { hex: rgbToHex([rgb.r, rgb.g, rgb.b].map((v) => Math.min(255, Math.max(0, Math.round(v * 255))))), share: c.share };
    });
}

export function seedsFromLogo(buffer) {
  const isPng = buffer.subarray(0, 8).toString('hex') === PNG_SIGNATURE;
  const text = isPng ? '' : buffer.toString('utf8');
  if (!isPng && !/<svg[\s>]/i.test(text)) throw new Error(UNSUPPORTED);
  const clusters = clusterColors(isPng ? pngSamples(buffer) : svgSamples(text));
  if (clusters.length === 0) throw new Error('The logo has no colored area that is large enough to serve as a key color. List the key colors in seeds.keys instead.');
  return clusters;
}
