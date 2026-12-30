import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../spec-support/sheets.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'base.css'), 'utf8');

describe('the base stylesheet', () => {
  it('puts its rules in the layer cf.base', () => {
    expect(sheet).toMatch(/@layer cf\.base \{/);
  });

  it('draws an address upright, in the type of its place', () => {
    expect(sheet).toMatch(/:where\(address\) \{\s*font-style: normal;/);
  });

  it('draws a marked word, such as a word of a search in a result, in the colors of the brand', () => {
    expect(sheet).toMatch(
      /:where\(mark\) \{\s*background: var\(--cf-color-background-brand-subtle\);\s*color: inherit;\s*font-weight: var\(--cf-font-weight-bold\);/,
    );
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});
