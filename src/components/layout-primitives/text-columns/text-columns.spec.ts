import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './text-columns.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'text-columns.css'), 'utf8');

describe('text-columns', () => {
  it('styles the class cf-text-columns', () => {
    expect(sheet).toMatch(/\.cf-text-columns(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
