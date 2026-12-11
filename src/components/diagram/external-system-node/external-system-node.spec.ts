import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './external-system-node.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'external-system-node.css'), 'utf8');

describe('external-system-node', () => {
  it('styles the class bx-external-system-node', () => {
    expect(sheet).toMatch(/\.bx-external-system-node(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
