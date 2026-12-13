import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './speaker-notes-style.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'speaker-notes-style.css'), 'utf8');

describe('speaker-notes-style', () => {
  it('styles the class cf-speaker-notes-style', () => {
    expect(sheet).toMatch(/\.cf-speaker-notes-style(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
