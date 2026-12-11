import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './button-group.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './button-group.samples.ts';

const TAGS = ['bx-button-group'];

describe('button-group', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-button-group with its defaults', async () => {
    const host = await mount('<bx-button-group></bx-button-group>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['orientation', 'variant'],
  classes: ['bx-button-group--stack-narrow', 'bx-button-group--stacked', 'bx-button-group__item'],
});
