import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './process-list-step.tsx';
import './process-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './process-list.samples.ts';

const TAGS = ['bx-process-list', 'bx-process-list-step'];

describe('process-list', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-process-list with its defaults', async () => {
    const host = await mount('<bx-process-list></bx-process-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
});
