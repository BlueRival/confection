import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'dependency-connector.css'), 'utf8');

describe('dependency-connector', () => {
  it('styles the class bx-dependency-connector', () => {
    expect(sheet).toMatch(/\.bx-dependency-connector(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});
