import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './chart-annotation.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'chart-annotation.css'), 'utf8');

describe('chart-annotation', () => {
  it('styles the class cf-chart-annotation', () => {
    expect(sheet).toMatch(/\.cf-chart-annotation(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
