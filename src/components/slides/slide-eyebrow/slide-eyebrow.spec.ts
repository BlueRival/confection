import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './slide-eyebrow.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'slide-eyebrow.css'), 'utf8');

describe('slide-eyebrow', () => {
  it('styles the class bx-slide-eyebrow', () => {
    expect(sheet).toMatch(/\.bx-slide-eyebrow(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
