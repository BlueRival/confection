import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './eyebrow-label.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'eyebrow-label.css'), 'utf8');

describe('eyebrow-label', () => {
  it('styles the class cf-eyebrow-label', () => {
    expect(sheet).toMatch(/\.cf-eyebrow-label(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
