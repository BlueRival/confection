import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './visually-hidden-text.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'visually-hidden-text.css'), 'utf8');

describe('visually-hidden-text', () => {
  it('styles the class bx-visually-hidden-text', () => {
    expect(sheet).toMatch(/\.bx-visually-hidden-text(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
