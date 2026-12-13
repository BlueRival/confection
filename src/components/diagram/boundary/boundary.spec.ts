import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './boundary.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'boundary.css'), 'utf8');

describe('boundary', () => {
  it('styles the class cf-boundary', () => {
    expect(sheet).toMatch(/\.cf-boundary(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-boundary__canvas'],
});
