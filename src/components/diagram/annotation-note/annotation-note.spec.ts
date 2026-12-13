import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './annotation-note.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'annotation-note.css'), 'utf8');

describe('annotation-note', () => {
  it('styles the class cf-annotation-note', () => {
    expect(sheet).toMatch(/\.cf-annotation-note(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
