import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './chart-tooltip.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'chart-tooltip.css'), 'utf8');

describe('chart-tooltip', () => {
  it('styles the class bx-chart-tooltip', () => {
    expect(sheet).toMatch(/\.bx-chart-tooltip(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
