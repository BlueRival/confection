import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './metric-slide.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'metric-slide.css'), 'utf8');

describe('metric-slide', () => {
  it('styles the class cf-metric-slide', () => {
    expect(sheet).toMatch(/\.cf-metric-slide(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
