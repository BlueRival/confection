import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './task-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './task-list.samples.ts';

const TAGS = ['bx-task-list'];

describe('task-list', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-task-list with its defaults', async () => {
    const host = await mount('<bx-task-list></bx-task-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['submitHeading'],
  classes: ['bx-task-list__page', 'bx-task-list__task-page'],
});
