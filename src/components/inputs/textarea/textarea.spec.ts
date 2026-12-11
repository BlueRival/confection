import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './textarea.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './textarea.samples.ts';

const TAGS = ['bx-textarea'];

describe('textarea', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-textarea with its defaults', async () => {
    const host = await mount('<bx-textarea></bx-textarea>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['characterCount', 'optional', 'value'],
  classes: ['bx-textarea__count--over'],
});
