import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './kpi-slide.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'kpi-slide.css'), 'utf8');

describe('kpi-slide', () => {
  it('styles the class cf-kpi-slide', () => {
    expect(sheet).toMatch(/\.cf-kpi-slide(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
