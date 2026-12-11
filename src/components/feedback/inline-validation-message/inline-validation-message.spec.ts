import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './inline-validation-message.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './inline-validation-message.samples.ts';

const TAGS = ['bx-inline-validation-message'];

describe('inline-validation-message', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-inline-validation-message with its defaults', async () => {
    const host = await mount('<bx-inline-validation-message></bx-inline-validation-message>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
});
