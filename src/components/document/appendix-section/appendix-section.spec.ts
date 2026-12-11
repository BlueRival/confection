import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './appendix-section.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'appendix-section.css'), 'utf8');

describe('appendix-section', () => {
  it('styles the class bx-appendix-section', () => {
    expect(sheet).toMatch(/\.bx-appendix-section(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
