import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './button.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './button.samples.ts';

const TAGS = ['bx-button'];

describe('button', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-button with its defaults', async () => {
    const host = await mount('<bx-button></bx-button>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['name', 'target', 'type', 'value'],
  classes: ['bx-button--icon-only'],
});
