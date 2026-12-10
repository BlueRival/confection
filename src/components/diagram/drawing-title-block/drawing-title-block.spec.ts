import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'drawing-title-block.css'), 'utf8');

describe('drawing-title-block', () => {
  it('styles the class bx-drawing-title-block', () => {
    expect(sheet).toMatch(/\.bx-drawing-title-block(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});
