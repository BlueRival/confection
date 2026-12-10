import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'sequence-diagram-canvas.css'), 'utf8');

describe('sequence-diagram-canvas', () => {
  it('styles the class bx-sequence-diagram-canvas', () => {
    expect(sheet).toMatch(/\.bx-sequence-diagram-canvas(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});
