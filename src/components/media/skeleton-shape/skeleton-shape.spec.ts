import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './skeleton-shape.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'skeleton-shape.css'), 'utf8');

describe('skeleton-shape', () => {
  it('styles the class bx-skeleton-shape', () => {
    expect(sheet).toMatch(/\.bx-skeleton-shape(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
