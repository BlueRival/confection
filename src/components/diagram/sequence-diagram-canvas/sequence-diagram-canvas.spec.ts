import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './sequence-diagram-canvas.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'sequence-diagram-canvas.css'), 'utf8');

describe('sequence-diagram-canvas', () => {
  it('styles the class cf-sequence-diagram-canvas', () => {
    expect(sheet).toMatch(/\.cf-sequence-diagram-canvas(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-sequence-diagram-canvas__below', 'cf-sequence-diagram-canvas__side'],
});
