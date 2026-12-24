// Measures fonts by drawing them in a headless browser, the same way the library is drawn. This is an edge: it starts a browser and ends it.
import { chromium } from 'playwright';
import type { Page } from 'playwright';
import { z } from 'zod';
import { BuilderError } from '../pipeline/builder-error.ts';
import { measurementSchema } from './rank.ts';
import type { Measurement } from './rank.ts';

/** A font to measure: the name to call it in a message, and the bytes of its file. */
export interface FontSource {
  readonly name: string;
  readonly bytes: Buffer;
}

const LETTERS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const TEXT = 'The quick brown fox jumps over the lazy dog. Account settings, monthly invoices and team reports';

const metricsSchema = measurementSchema
  .unwrap()
  .omit({ foot: true, contrast: true, pictures: true })
  .extend({ xHeight: z.number().positive(), missing: z.string() });
const drawingSchema = measurementSchema.unwrap().pick({ foot: true, contrast: true, pictures: true });

// The functions below run in the page, so each carries all it needs.

const loadInPage = async ({ id, data }: { readonly id: string; readonly data: string }): Promise<boolean> => {
  // A font with several weights in one file is drawn at 400. A font with one weight is drawn as it is.
  const face = new FontFace(id, `url(data:font/woff2;base64,${data})`, { weight: '1 1000' });
  const loaded = await face.load().then(
    () => true,
    () => false,
  );
  if (loaded) {
    document.fonts.add(face);
  }
  return loaded;
};

const metricsInPage = ({ id, letters, text }: { readonly id: string; readonly letters: string; readonly text: string }) => {
  const pen = document.createElement('canvas').getContext('2d');
  if (pen === null) {
    throw new Error('the browser has no canvas');
  }
  const widthWith = (fallback: string, letter: string): number => {
    pen.font = `400 1000px "${id}", ${fallback}`;
    return pen.measureText(letter).width;
  };
  // A letter that the file lacks is drawn with the fallback, so its width changes with the fallback.
  const missing = [...letters].filter((letter) => widthWith('monospace', letter) !== widthWith('serif', letter)).join('');
  const widthOf = (part: string): number => pen.measureText(part).width / 1000;
  const small = pen.measureText('x');
  const xHeight = small.actualBoundingBoxAscent / 1000;
  const capHeight = pen.measureText('H').actualBoundingBoxAscent / 1000;
  const digits = Array.from({ length: 10 }, (_, digit) => widthOf(String(digit)));
  const offCenter = capHeight / 2 - (small.fontBoundingBoxAscent - small.fontBoundingBoxDescent) / 2000;
  return {
    missing,
    xHeight,
    offCenter,
    width: widthOf(text) / text.length / xHeight,
    digitSpread: Math.max(...digits) - Math.min(...digits),
    narrow: widthOf('i'),
    wide: widthOf('m'),
  };
};

const drawInPage = ({ id, letters, size }: { readonly id: string; readonly letters: string; readonly size: number }) => {
  const SIDE = 260;
  const BASELINE = 190;
  const STEP = 4;
  const canvas = Object.assign(document.createElement('canvas'), { width: SIDE, height: SIDE });
  const pen = canvas.getContext('2d', { willReadFrequently: true });
  if (pen === null) {
    throw new Error('the browser has no canvas');
  }
  pen.font = `400 ${size}px "${id}"`;
  const inkOf = (letter: string): ((row: number, column: number) => number) => {
    pen.clearRect(0, 0, SIDE, SIDE);
    const box = pen.measureText(letter);
    pen.fillText(letter, SIDE / 2 - (box.actualBoundingBoxRight - box.actualBoundingBoxLeft) / 2, BASELINE);
    const { data } = pen.getImageData(0, 0, SIDE, SIDE);
    return (row, column) => data[(row * SIDE + column) * 4 + 3] ?? 0;
  };
  const points = Array.from({ length: SIDE / STEP }, (_, index) => index * STEP);
  const pictures = [...letters].map((letter) => {
    const ink = inkOf(letter);
    return points.flatMap((row) => points.map((column) => ink(row, column)));
  });
  const capital = inkOf('H');
  const rowInk = (row: number): number => Array.from({ length: SIDE }, (_, column) => capital(row, column)).reduce((sum, ink) => sum + ink, 0);
  const ring = inkOf('o');
  const length = (dark: readonly boolean[]): number => dark.slice(dark.indexOf(true)).indexOf(false);
  const across = Array.from({ length: SIDE }, (_, column) => ring(BASELINE - 50, column) > 127);
  const down = Array.from({ length: SIDE }, (_, row) => ring(row, SIDE / 2) > 127);
  // As one text: the browser hands over a text of this size many times faster than the same numbers one by one.
  return JSON.stringify({ pictures, contrast: length(across) / length(down), foot: rowInk(BASELINE - 2) / rowInk(BASELINE - 35) });
};

async function measureOne(page: Page, { name, bytes }: FontSource, id: string): Promise<Measurement> {
  if (!(await page.evaluate(loadInPage, { id, data: bytes.toString('base64') }))) {
    throw new BuilderError(`${name} is not a font file that a browser reads (TTF, OTF, WOFF or WOFF2)`);
  }
  const { xHeight, missing, ...metrics } = metricsSchema.parse(await page.evaluate(metricsInPage, { id, letters: LETTERS, text: TEXT }));
  if (missing !== '') {
    throw new BuilderError(`${name} lacks these characters, so it cannot be compared: ${missing}`);
  }
  return { ...metrics, ...drawingSchema.parse(JSON.parse(await page.evaluate(drawInPage, { id, letters: LETTERS, size: 100 / xHeight }))) };
}

/** The measurements of `fonts`, in their order. A file that is no font, or that lacks a Latin letter or a digit, stops it with a message. */
export async function measureFonts(fonts: readonly FontSource[]): Promise<readonly Measurement[]> {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const measurements: Measurement[] = [];
    for (const [index, font] of fonts.entries()) {
      measurements.push(await measureOne(page, font, `font-${index}`));
    }
    return measurements;
  } finally {
    await browser.close();
  }
}
