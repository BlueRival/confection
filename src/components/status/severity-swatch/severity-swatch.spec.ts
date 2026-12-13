import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './severity-swatch.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'severity-swatch.css'), 'utf8');

describe('severity-swatch', () => {
  it('styles the class cf-severity-swatch', () => {
    expect(sheet).toMatch(/\.cf-severity-swatch(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
