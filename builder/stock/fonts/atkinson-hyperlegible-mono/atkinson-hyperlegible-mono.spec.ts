import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { facesFileSchema } from '../../../lib/font-faces.ts';

const folder = import.meta.dirname;
const stored = facesFileSchema.parse(JSON.parse(fs.readFileSync(path.join(folder, 'faces.json'), 'utf8')));

describe('the font family atkinson-hyperlegible-mono', () => {
  it('lists its faces, each with a font file in the folder', () => {
    expect(stored.faces.length).toBeGreaterThan(0);
    expect(stored.faces.filter((face) => !fs.existsSync(path.join(folder, face.file))).map((face) => face.file)).toEqual([]);
  });

  it('has no font file that no face names', () => {
    const named = new Set(stored.faces.map((face) => face.file));
    expect(fs.readdirSync(folder).filter((file) => file.endsWith('.woff2') && !named.has(file))).toEqual([]);
  });

  it('comes with the text of its license', () => {
    expect(stored.license).not.toBe('');
    expect(fs.readFileSync(path.join(folder, 'LICENSE.txt'), 'utf8').trim()).not.toBe('');
  });
});
