import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './numeric-text.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'numeric-text.css'), 'utf8');

describe('numeric-text', () => {
  it('styles the class cf-numeric-text', () => {
    expect(sheet).toMatch(/\.cf-numeric-text(?![a-z0-9-])/);
  });

  it('starts where every other text style starts', () => {
    expect(sheet).not.toMatch(/text-align/);
  });
});

checkContract(import.meta.dirname, samples);
