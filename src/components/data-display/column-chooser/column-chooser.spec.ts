import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './column-chooser.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './column-chooser.samples.ts';

const TAGS = ['bx-column-chooser'];

describe('column-chooser', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-column-chooser with its defaults', async () => {
    const host = await mount('<bx-column-chooser></bx-column-chooser>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
