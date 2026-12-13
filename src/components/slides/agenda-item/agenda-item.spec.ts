import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './agenda-item.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'agenda-item.css'), 'utf8');

describe('agenda-item', () => {
  it('styles the class cf-agenda-item', () => {
    expect(sheet).toMatch(/\.cf-agenda-item(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
