import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './helper-text.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'helper-text.css'), 'utf8');

describe('helper-text', () => {
  it('styles the class cf-helper-text', () => {
    expect(sheet).toMatch(/\.cf-helper-text(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
