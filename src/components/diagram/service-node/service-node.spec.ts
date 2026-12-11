import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './service-node.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'service-node.css'), 'utf8');

describe('service-node', () => {
  it('styles the class bx-service-node', () => {
    expect(sheet).toMatch(/\.bx-service-node(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-service-node__status--error', 'bx-service-node__status--info'],
});
