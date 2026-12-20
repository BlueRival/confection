// The download size of each component and of the whole library holds or shrinks. The sizes are recorded in download-sizes.json; a change of size, either
// way, fails here until `npm run -s sizes:write` records the new sizes, so every growth shows in the change that caused it.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { afterAll, describe, expect, it } from 'vitest';
import { removeWhole } from '../builder/pipeline/remove-tree.ts';
import { downloadSizesSchema, measureDownloads } from './download-size.ts';

const recorded = downloadSizesSchema.parse(JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'download-sizes.json'), 'utf8')));
const measured = measureDownloads(path.resolve(import.meta.dirname, '..', 'dist', 'components'));

describe('the download size, in KB compressed with gzip', () => {
  it('of each component, with every file it loads, is the size recorded for it', () => {
    expect(measured.components).toEqual(recorded.components);
  });

  it('of the whole library is the size recorded for it', () => {
    expect(measured.total).toBe(recorded.total);
  });
});

describe('measuring a download', () => {
  const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'download-size-')));
  afterAll(() => removeWhole(base));
  // Text that gzip cannot shrink, so each file has a size in KB that is known before it is compressed.
  const noise = (kilobytes: number, seed: number): string =>
    Array.from({ length: kilobytes * 1024 }, (_, i) => String.fromCharCode(97 + (((i * 7919 + seed * 104729) % 9973) % 26))).join('');
  const write = (files: Record<string, string>): void =>
    Object.entries(files).forEach(([name, text]) => fs.writeFileSync(path.join(base, name), text));
  const gzKb = (text: string): number => zlib.gzipSync(text).length / 1024;
  const a = noise(3, 1);
  const b = noise(2, 2);
  write({
    'cf-one.js': `import{x}from"./p-a.js";import{y}from"./p-b.js";`,
    'cf-two.js': 'import{x}from"./p-a.js";',
    'p-a.js': `import{y}from"./p-b.js";${a}`,
    'p-b.js': `import{x}from"./p-a.js";${b}`,
    'index.js': '',
  });

  it('counts a file that two imports reach once, and follows imports that form a cycle', () => {
    const { components } = measureDownloads(base);
    expect(components['cf-one']).toBe(components['cf-two']);
    expect(components['cf-one']).toBeGreaterThanOrEqual(Math.ceil(gzKb(a) + gzKb(b)));
  });

  it('names only the files of components, and counts every script in the whole', () => {
    const sizes = measureDownloads(base);
    expect(Object.keys(sizes.components)).toEqual(['cf-one', 'cf-two']);
    expect(sizes.total).toBeGreaterThanOrEqual(sizes.components['cf-one'] ?? Infinity);
  });
});
