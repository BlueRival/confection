import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './image.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './image.samples.ts';

const TAGS = ['bx-image'];

describe('image', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-image with its defaults', async () => {
    const host = await mount('<bx-image></bx-image>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['corners', 'ratio'],
  classes: ['bx-image--1x1', 'bx-image--3x2', 'bx-image__img'],
});
