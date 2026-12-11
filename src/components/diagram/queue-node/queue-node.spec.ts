import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './queue-node.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'queue-node.css'), 'utf8');

describe('queue-node', () => {
  it('styles the class bx-queue-node', () => {
    expect(sheet).toMatch(/\.bx-queue-node(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
