import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './chart-slide.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'chart-slide.css'), 'utf8');

describe('chart-slide', () => {
  it('styles the class bx-chart-slide', () => {
    expect(sheet).toMatch(/\.bx-chart-slide(?![a-z0-9-])/);
  });

  it('puts the chart in the middle of the free height of the slide', () => {
    expect(sheet).toMatch(/\.bx-chart-slide__layout \{[^}]*align-content: center;/);
  });
});

checkContract(import.meta.dirname, samples);
