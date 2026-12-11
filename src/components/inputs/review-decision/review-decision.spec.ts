import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './review-decision.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './review-decision.samples.ts';

const TAGS = ['bx-review-decision'];

describe('review-decision', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-review-decision with its defaults', async () => {
    const host = await mount('<bx-review-decision></bx-review-decision>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['resultHeading', 'resultText'],
  classes: ['bx-review-decision__page', 'bx-review-decision__result--rejected'],
});
