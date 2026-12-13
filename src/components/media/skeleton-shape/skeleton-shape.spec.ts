import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './skeleton-shape.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'skeleton-shape.css'), 'utf8');

describe('skeleton-shape', () => {
  it('styles the class cf-skeleton-shape', () => {
    expect(sheet).toMatch(/\.cf-skeleton-shape(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
