import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './chart-axis.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'chart-axis.css'), 'utf8');

describe('chart-axis', () => {
  it('styles the class cf-chart-axis', () => {
    expect(sheet).toMatch(/\.cf-chart-axis(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-chart-axis__hit', 'cf-chart-axis__hit--active', 'cf-chart-axis__leader', 'cf-chart-axis__value'],
});
