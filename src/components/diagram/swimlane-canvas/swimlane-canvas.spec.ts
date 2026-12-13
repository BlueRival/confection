import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './swimlane-canvas.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'swimlane-canvas.css'), 'utf8');

describe('swimlane-canvas', () => {
  it('styles the class cf-swimlane-canvas', () => {
    expect(sheet).toMatch(/\.cf-swimlane-canvas(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-swimlane-canvas__below', 'cf-swimlane-canvas__side'],
});
