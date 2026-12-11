import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './running-header-and-footer.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'running-header-and-footer.css'), 'utf8');

describe('running-header-and-footer', () => {
  it('styles the class bx-running-header-and-footer', () => {
    expect(sheet).toMatch(/\.bx-running-header-and-footer(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
