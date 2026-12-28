import fs from 'node:fs';
import path from 'node:path';
import { expect, it } from 'vitest';
import { axesOfFont } from '../../../../spec-support/font-axes.ts';
import { faultsOfFontFamily } from '../../../../spec-support/font-family.ts';

it('bodoni-moda has every font file that it lists, no other, and its license', () => {
  expect(faultsOfFontFamily(import.meta.dirname)).toEqual([]);
});

// With the axis opsz, a browser takes a design with thinner strokes for larger text, and the thin strokes of a figure of 28 px become hairlines.
it('bodoni-moda holds the design for the smallest text alone, so its thin strokes can be read at every size', () => {
  const files = fs.readdirSync(import.meta.dirname).filter((name) => name.endsWith('.woff2'));
  const axes = files.flatMap((name) => axesOfFont(path.join(import.meta.dirname, name)));
  expect([...new Set(axes)]).toEqual(['wght']);
});
