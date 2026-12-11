import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './slider.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './slider.samples.ts';

const TAGS = ['bx-slider'];

describe('slider', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-slider with its defaults', async () => {
    const host = await mount('<bx-slider></bx-slider>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['name', 'required'],
  classes: ['bx-slider__number'],
});
