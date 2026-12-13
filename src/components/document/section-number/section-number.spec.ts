import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './section-number.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'section-number.css'), 'utf8');

describe('section-number', () => {
  it('styles the class bx-section-number', () => {
    expect(sheet).toMatch(/\.bx-section-number(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
