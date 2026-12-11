import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './chart-axis.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'chart-axis.css'), 'utf8');

describe('chart-axis', () => {
  it('styles the class bx-chart-axis', () => {
    expect(sheet).toMatch(/\.bx-chart-axis(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-chart-axis__hit', 'bx-chart-axis__hit--active', 'bx-chart-axis__leader', 'bx-chart-axis__value'],
});
