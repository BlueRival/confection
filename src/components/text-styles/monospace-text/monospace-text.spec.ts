import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './monospace-text.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'monospace-text.css'), 'utf8');

describe('monospace-text', () => {
  it('styles the class cf-monospace-text', () => {
    expect(sheet).toMatch(/\.cf-monospace-text(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
