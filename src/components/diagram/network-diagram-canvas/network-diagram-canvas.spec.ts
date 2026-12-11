import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './network-diagram-canvas.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'network-diagram-canvas.css'), 'utf8');

describe('network-diagram-canvas', () => {
  it('styles the class bx-network-diagram-canvas', () => {
    expect(sheet).toMatch(/\.bx-network-diagram-canvas(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-network-diagram-canvas__side'],
});
