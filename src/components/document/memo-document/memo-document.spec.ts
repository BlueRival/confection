import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './memo-document.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'memo-document.css'), 'utf8');

describe('memo-document', () => {
  it('styles the class cf-memo-document', () => {
    expect(sheet).toMatch(/\.cf-memo-document(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples);
