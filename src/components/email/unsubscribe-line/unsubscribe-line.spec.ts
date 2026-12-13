import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './unsubscribe-line.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'unsubscribe-line.css'), 'utf8');

describe('unsubscribe-line', () => {
  it('styles the class cf-unsubscribe-line', () => {
    expect(sheet).toMatch(/\.cf-unsubscribe-line(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
