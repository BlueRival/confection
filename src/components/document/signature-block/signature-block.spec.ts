import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './signature-block.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'signature-block.css'), 'utf8');

describe('signature-block', () => {
  it('styles the class cf-signature-block', () => {
    expect(sheet).toMatch(/\.cf-signature-block(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
