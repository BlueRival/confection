import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './three-column-slide.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'three-column-slide.css'), 'utf8');

describe('three-column-slide', () => {
  it('styles the class bx-three-column-slide', () => {
    expect(sheet).toMatch(/\.bx-three-column-slide(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
