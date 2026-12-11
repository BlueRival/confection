import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './heading.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'heading.css'), 'utf8');

describe('heading', () => {
  it('styles the class bx-heading', () => {
    expect(sheet).toMatch(/\.bx-heading(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: [
    'bx-heading--display-md', 'bx-heading--display-sm', 'bx-heading--headline-lg', 'bx-heading--headline-md', 'bx-heading--headline-sm',
    'bx-heading--title-lg', 'bx-heading--title-md',
  ],
});
