import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './sequence-diagram-canvas.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'sequence-diagram-canvas.css'), 'utf8');

describe('sequence-diagram-canvas', () => {
  it('styles the class bx-sequence-diagram-canvas', () => {
    expect(sheet).toMatch(/\.bx-sequence-diagram-canvas(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-sequence-diagram-canvas__below', 'bx-sequence-diagram-canvas__side'],
});
