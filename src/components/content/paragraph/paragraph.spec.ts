import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './paragraph.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'paragraph.css'), 'utf8');

describe('paragraph', () => {
  it('styles the class cf-paragraph', () => {
    expect(sheet).toMatch(/\.cf-paragraph(?![a-z0-9-])/);
  });
});

describe('the samples of paragraph', () => {
  // A line of body text holds about 14 words, so this many words fill three lines.
  it.each(samples)('have three lines or more in each paragraph: $name', ({ html }) => {
    const words = html
      .split('</p>')
      .slice(0, -1)
      .map((paragraph) => paragraph.replaceAll(/<[^>]*>/gu, '').split(/\s+/u).length);
    expect(Math.min(...words)).toBeGreaterThan(30);
  });
});

checkContract(import.meta.dirname, samples);
