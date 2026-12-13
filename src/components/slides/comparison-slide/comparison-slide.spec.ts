import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './comparison-slide.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'comparison-slide.css'), 'utf8');

describe('comparison-slide', () => {
  it('styles the class cf-comparison-slide', () => {
    expect(sheet).toMatch(/\.cf-comparison-slide(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
