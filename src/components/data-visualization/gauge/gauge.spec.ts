import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './gauge.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './gauge.samples.ts';

const TAGS = ['bx-gauge'];

describe('gauge', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-gauge with its defaults', async () => {
    const host = await mount('<bx-gauge></bx-gauge>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['max', 'min', 'size'],
  classes: [
    'bx-gauge__band', 'bx-gauge__band--active', 'bx-gauge__band--bad', 'bx-gauge__band--caution', 'bx-gauge__band--good', 'bx-gauge__band-name',
    'bx-gauge__key--neutral', 'bx-gauge__marker', 'bx-gauge__marker-ring', 'bx-gauge__reading',
  ],
});
