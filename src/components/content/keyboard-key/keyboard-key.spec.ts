import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './keyboard-key.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'keyboard-key.css'), 'utf8');

describe('keyboard-key', () => {
  it('styles the class bx-keyboard-key', () => {
    expect(sheet).toMatch(/\.bx-keyboard-key(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
