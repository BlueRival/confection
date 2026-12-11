import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './eyebrow-label.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'eyebrow-label.css'), 'utf8');

describe('eyebrow-label', () => {
  it('styles the class bx-eyebrow-label', () => {
    expect(sheet).toMatch(/\.bx-eyebrow-label(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
