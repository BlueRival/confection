import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './inline-code.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'inline-code.css'), 'utf8');

describe('inline-code', () => {
  it('styles the class cf-inline-code', () => {
    expect(sheet).toMatch(/\.cf-inline-code(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
