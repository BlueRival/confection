import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './org-chart-canvas.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'org-chart-canvas.css'), 'utf8');

describe('org-chart-canvas', () => {
  it('styles the class cf-org-chart-canvas', () => {
    expect(sheet).toMatch(/\.cf-org-chart-canvas(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-org-chart-canvas__below', 'cf-org-chart-canvas__side'],
});
