import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './event-connector.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'event-connector.css'), 'utf8');

describe('event-connector', () => {
  it('styles the class bx-event-connector', () => {
    expect(sheet).toMatch(/\.bx-event-connector(?![a-z0-9-])/);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
