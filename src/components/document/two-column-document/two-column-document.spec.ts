import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './two-column-document.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'two-column-document.css'), 'utf8');

describe('two-column-document', () => {
  it('styles the class bx-two-column-document', () => {
    expect(sheet).toMatch(/\.bx-two-column-document(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-two-column-document__subheading'],
});
