import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './architecture-diagram-slide.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'architecture-diagram-slide.css'), 'utf8');

describe('architecture-diagram-slide', () => {
  it('styles the class bx-architecture-diagram-slide', () => {
    expect(sheet).toMatch(/\.bx-architecture-diagram-slide(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
