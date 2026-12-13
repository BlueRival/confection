import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './process-flow-canvas.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'process-flow-canvas.css'), 'utf8');

describe('process-flow-canvas', () => {
  it('styles the class cf-process-flow-canvas', () => {
    expect(sheet).toMatch(/\.cf-process-flow-canvas(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-process-flow-canvas__below', 'cf-process-flow-canvas__side'],
});
