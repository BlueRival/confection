import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './segmented-control-option.tsx';
import './segmented-control.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './segmented-control.samples.ts';

const TAGS = ['bx-segmented-control', 'bx-segmented-control-option'];

describe('segmented-control', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-segmented-control with its defaults', async () => {
    const host = await mount('<bx-segmented-control></bx-segmented-control>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['name', 'size'],
  classes: ['bx-segmented-control--lg'],
});
