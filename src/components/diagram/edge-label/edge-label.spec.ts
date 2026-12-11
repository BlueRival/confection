import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './edge-label.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'edge-label.css'), 'utf8');

describe('edge-label', () => {
  it('styles the class bx-edge-label', () => {
    expect(sheet).toMatch(/\.bx-edge-label(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-edge-label--on-surface'],
});
