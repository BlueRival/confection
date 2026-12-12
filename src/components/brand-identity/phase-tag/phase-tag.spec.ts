import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './phase-tag.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'phase-tag.css'), 'utf8');

describe('phase-tag', () => {
  it('styles the class bx-phase-tag', () => {
    expect(sheet).toMatch(/\.bx-phase-tag(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-phase-tag--pilot'],
});
