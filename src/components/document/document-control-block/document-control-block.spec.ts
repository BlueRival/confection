import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './document-control-block.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'document-control-block.css'), 'utf8');

describe('document-control-block', () => {
  it('styles the class cf-document-control-block', () => {
    expect(sheet).toMatch(/\.cf-document-control-block(?![a-z0-9-])/);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-document-control-block__value--in-review'],
});
