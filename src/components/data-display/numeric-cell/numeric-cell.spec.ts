import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './numeric-cell.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'numeric-cell.css'), 'utf8');

describe('numeric-cell', () => {
  it('styles the class cf-numeric-cell', () => {
    expect(sheet).toMatch(/\.cf-numeric-cell(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
