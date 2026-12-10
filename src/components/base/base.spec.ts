import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../spec-support/sheets.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'base.css'), 'utf8');

describe('the base stylesheet', () => {
  it('puts its rules in the layer bx.base', () => {
    expect(sheet).toMatch(/@layer bx\.base \{/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});
