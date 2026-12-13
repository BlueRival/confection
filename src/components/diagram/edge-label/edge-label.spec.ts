import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './edge-label.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'edge-label.css'), 'utf8');

describe('edge-label', () => {
  it('styles the class cf-edge-label', () => {
    expect(sheet).toMatch(/\.cf-edge-label(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-edge-label--on-surface'],
});
