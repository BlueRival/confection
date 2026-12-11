import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './stack.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'stack.css'), 'utf8');

describe('stack', () => {
  it('styles the class bx-stack', () => {
    expect(sheet).toMatch(/\.bx-stack(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-stack--loose'],
});
