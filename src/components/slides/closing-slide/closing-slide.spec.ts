import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './closing-slide.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'closing-slide.css'), 'utf8');

describe('closing-slide', () => {
  it('styles the class bx-closing-slide', () => {
    expect(sheet).toMatch(/\.bx-closing-slide(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-closing-slide__logo'],
});
