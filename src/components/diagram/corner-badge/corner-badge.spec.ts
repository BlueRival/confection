import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './corner-badge.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'corner-badge.css'), 'utf8');

describe('corner-badge', () => {
  it('styles the class cf-corner-badge', () => {
    expect(sheet).toMatch(/\.cf-corner-badge(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
