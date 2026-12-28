// The key colors of the file of a logo. A PNG is decoded with zlib, and an SVG is read as text. logo-colors.ts finds the key colors in what they hold.
import { inflateSync } from 'node:zlib';
import { logoColors, svgSamples } from './logo-colors.ts';
import type { LogoColor, Sample } from './logo-colors.ts';

/** A decoded PNG: its width, its height, its bytes for each pixel (3 or 4), and the unfiltered bytes. */
type Png = { readonly w: number; readonly h: number; readonly bpp: 3 | 4; readonly data: Buffer };

const MIN_ALPHA = 200;
const TARGET_SAMPLES = 60000;
const PNG_SIGNATURE = '89504e470d0a1a0a';

const UNSUPPORTED = 'Logo colors need an SVG or an 8-bit RGB or RGBA PNG without interlacing. Supply an SVG or convert the PNG.';

function paeth(a: number, b: number, c: number): number {
  const pa = Math.abs(b - c);
  const pb = Math.abs(a - c);
  const pc = Math.abs(a + b - 2 * c);
  if (pa <= pb && pa <= pc) {
    return a;
  }
  return pb <= pc ? b : c;
}

function unfilter(raw: Buffer, w: number, h: number, bpp: number): Buffer {
  const stride = w * bpp;
  const out = Buffer.alloc(h * stride);
  for (let y = 0; y < h; y++) {
    const filter = raw[y * (stride + 1)] ?? 0;
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? (out[y * stride + x - bpp] ?? 0) : 0;
      const b = y > 0 ? (out[(y - 1) * stride + x] ?? 0) : 0;
      const c = x >= bpp && y > 0 ? (out[(y - 1) * stride + x - bpp] ?? 0) : 0;
      let v = line[x] ?? 0;
      if (filter === 1) {
        v += a;
      } else if (filter === 2) {
        v += b;
      } else if (filter === 3) {
        v += (a + b) >> 1;
      } else if (filter === 4) {
        v += paeth(a, b, c);
      }
      out[y * stride + x] = v & 255;
    }
  }
  return out;
}

/** The decoded image of an 8-bit RGB or RGBA PNG without interlacing. A PNG of another kind throws. */
export function decodePng(buf: Buffer): Png {
  let p = 8;
  let header: { w: number; h: number; depth: number | undefined; type: number | undefined; interlace: number | undefined } | undefined;
  const idat: Buffer[] = [];
  while (p + 12 <= buf.length) {
    const len = buf.readUInt32BE(p);
    const type = buf.toString('ascii', p + 4, p + 8);
    const data = buf.subarray(p + 8, p + 8 + len);
    if (type === 'IHDR') {
      header = { w: data.readUInt32BE(0), h: data.readUInt32BE(4), depth: data[8], type: data[9], interlace: data[12] };
    }
    if (type === 'IDAT') {
      idat.push(data);
    }
    p += 12 + len;
  }
  if (!header || header.depth !== 8 || header.interlace !== 0 || (header.type !== 6 && header.type !== 2)) {
    throw new Error(UNSUPPORTED);
  }
  const bpp = header.type === 6 ? 4 : 3;
  return { w: header.w, h: header.h, bpp, data: unfilter(inflateSync(Buffer.concat(idat)), header.w, header.h, bpp) };
}

// Samples of an image as { r, g, b, weight } with 0 to 255 channels. Large images are sampled on a grid.
function pngSamples(buf: Buffer): Sample[] {
  const img = decodePng(buf);
  const step = Math.max(1, Math.floor(Math.sqrt((img.w * img.h) / TARGET_SAMPLES)));
  const samples: Sample[] = [];
  for (let y = 0; y < img.h; y += step) {
    for (let x = 0; x < img.w; x += step) {
      const i = (y * img.w + x) * img.bpp;
      if (img.bpp === 4 && (img.data[i + 3] ?? 0) < MIN_ALPHA) {
        continue;
      }
      samples.push({ r: img.data[i] ?? 0, g: img.data[i + 1] ?? 0, b: img.data[i + 2] ?? 0, weight: 1 });
    }
  }
  return samples;
}

/** The key colors of a logo, an SVG or a PNG, strongest first. A logo with no colored area that is large enough throws. */
export function seedsFromLogo(buffer: Buffer): LogoColor[] {
  const isPng = buffer.subarray(0, 8).toString('hex') === PNG_SIGNATURE;
  const text = isPng ? '' : buffer.toString('utf8');
  if (!isPng && !/<svg[\s>]/i.test(text)) {
    throw new Error(UNSUPPORTED);
  }
  return logoColors(isPng ? pngSamples(buffer) : svgSamples(text));
}
