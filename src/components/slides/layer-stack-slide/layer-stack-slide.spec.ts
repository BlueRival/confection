import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'layer-stack-slide.css'), 'utf8');

describe('layer-stack-slide', () => {
  it('styles the class bx-layer-stack-slide', () => {
    expect(sheet).toMatch(/\.bx-layer-stack-slide(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});
