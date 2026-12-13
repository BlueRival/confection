import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './reference-line.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'reference-line.css'), 'utf8');

describe('reference-line', () => {
  it('styles the class cf-reference-line', () => {
    expect(sheet).toMatch(/\.cf-reference-line(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
