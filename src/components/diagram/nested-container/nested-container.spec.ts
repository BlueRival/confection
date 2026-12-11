import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './nested-container.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'nested-container.css'), 'utf8');

describe('nested-container', () => {
  it('styles the class bx-nested-container', () => {
    expect(sheet).toMatch(/\.bx-nested-container(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
