import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './phased-plan-sequence.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'phased-plan-sequence.css'), 'utf8');

describe('phased-plan-sequence', () => {
  it('styles the class cf-phased-plan-sequence', () => {
    expect(sheet).toMatch(/\.cf-phased-plan-sequence(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
