import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './start-and-end-node.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'start-and-end-node.css'), 'utf8');

describe('start-and-end-node', () => {
  it('styles the class bx-start-and-end-node', () => {
    expect(sheet).toMatch(/\.bx-start-and-end-node(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
