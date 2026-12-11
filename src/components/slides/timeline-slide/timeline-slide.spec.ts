import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './timeline-slide.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'timeline-slide.css'), 'utf8');

describe('timeline-slide', () => {
  it('styles the class bx-timeline-slide', () => {
    expect(sheet).toMatch(/\.bx-timeline-slide(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: [
    'bx-timeline-slide__phase--span-1', 'bx-timeline-slide__phase--span-5', 'bx-timeline-slide__phases--count-3',
    'bx-timeline-slide__phases--count-4', 'bx-timeline-slide__track--count-3',
  ],
});
