import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './badge.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'badge.css'), 'utf8');

describe('badge', () => {
  it('styles the class bx-badge', () => {
    expect(sheet).toMatch(/\.bx-badge(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
