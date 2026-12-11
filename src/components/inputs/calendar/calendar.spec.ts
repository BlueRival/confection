import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './calendar.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './calendar.samples.ts';

const TAGS = ['bx-calendar'];

describe('calendar', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-calendar with its defaults', async () => {
    const host = await mount('<bx-calendar></bx-calendar>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-calendar__cell--preview'],
});
