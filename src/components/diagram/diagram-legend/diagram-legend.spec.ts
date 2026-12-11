import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './diagram-legend.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'diagram-legend.css'), 'utf8');

describe('diagram-legend', () => {
  it('styles the class bx-diagram-legend', () => {
    expect(sheet).toMatch(/\.bx-diagram-legend(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-diagram-legend__canvas'],
});
