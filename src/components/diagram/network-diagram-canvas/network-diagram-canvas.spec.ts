import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './network-diagram-canvas.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'network-diagram-canvas.css'), 'utf8');

describe('network-diagram-canvas', () => {
  it('styles the class cf-network-diagram-canvas', () => {
    expect(sheet).toMatch(/\.cf-network-diagram-canvas(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-network-diagram-canvas__side'],
});
