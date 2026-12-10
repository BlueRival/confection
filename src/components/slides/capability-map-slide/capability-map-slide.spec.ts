import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'capability-map-slide.css'), 'utf8');

describe('capability-map-slide', () => {
  it('styles the class bx-capability-map-slide', () => {
    expect(sheet).toMatch(/\.bx-capability-map-slide(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});
