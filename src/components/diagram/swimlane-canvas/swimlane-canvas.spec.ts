import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './swimlane-canvas.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'swimlane-canvas.css'), 'utf8');

describe('swimlane-canvas', () => {
  it('styles the class bx-swimlane-canvas', () => {
    expect(sheet).toMatch(/\.bx-swimlane-canvas(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-swimlane-canvas__below', 'bx-swimlane-canvas__side'],
});
