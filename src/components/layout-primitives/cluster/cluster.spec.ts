import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './cluster.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'cluster.css'), 'utf8');

describe('cluster', () => {
  it('styles the class bx-cluster', () => {
    expect(sheet).toMatch(/\.bx-cluster(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-cluster--baseline', 'bx-cluster--loose', 'bx-cluster--nowrap'],
});
