import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './icon.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'icon.css'), 'utf8');

describe('icon', () => {
  it('styles the class cf-icon', () => {
    expect(sheet).toMatch(/\.cf-icon(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
