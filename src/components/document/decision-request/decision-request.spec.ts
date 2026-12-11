import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './decision-request.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'decision-request.css'), 'utf8');

describe('decision-request', () => {
  it('styles the class bx-decision-request', () => {
    expect(sheet).toMatch(/\.bx-decision-request(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-decision-request__option--recommended'],
});
