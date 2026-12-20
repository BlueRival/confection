import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './timeline-slide.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'timeline-slide.css'), 'utf8');

describe('timeline-slide', () => {
  it('styles the class cf-timeline-slide', () => {
    expect(sheet).toMatch(/\.cf-timeline-slide(?![a-z0-9-])/);
  });

  it('puts the milestones in the middle of the height that the title and the phases leave free', () => {
    expect(sheet).toMatch(/\.cf-timeline-slide__track \{[^}]*margin-block: auto;/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: [
    'cf-timeline-slide__phase--span-1',
    'cf-timeline-slide__phase--span-5',
    'cf-timeline-slide__phases--count-3',
    'cf-timeline-slide__phases--count-4',
    'cf-timeline-slide__track--count-3',
  ],
});
