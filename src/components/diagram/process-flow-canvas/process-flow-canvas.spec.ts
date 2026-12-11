import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './process-flow-canvas.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'process-flow-canvas.css'), 'utf8');

describe('process-flow-canvas', () => {
  it('styles the class bx-process-flow-canvas', () => {
    expect(sheet).toMatch(/\.bx-process-flow-canvas(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-process-flow-canvas__below', 'bx-process-flow-canvas__side'],
});
