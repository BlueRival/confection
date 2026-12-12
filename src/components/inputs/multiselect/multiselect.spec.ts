import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './multiselect.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './multiselect.samples.ts';

describe('multiselect', () => {
  it('renders bx-multiselect with its defaults', async () => {
    const host = await mount('<bx-multiselect></bx-multiselect>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it.each([
    { values: ['a', 'b'], noun: 'teams', nounOne: 'team', text: '2 teams selected' },
    { values: ['a'], noun: 'teams', nounOne: 'team', text: '1 team selected' },
    { values: ['a'], noun: 'teams', nounOne: '', text: '1 selected' },
    { values: ['a', 'b'], noun: '', nounOne: '', text: '2 selected' },
  ])('counts $values.length chosen with the nouns "$noun" and "$nounOne" as "$text"', async ({ values, noun, nounOne, text }) => {
    const host = await mount<HTMLElement & { values: string[]; noun: string; nounOne: string }>('<bx-multiselect></bx-multiselect>');
    Object.assign(host, { values, noun, nounOne });
    await rendered();
    expect(host.shadowRoot?.querySelector('.bx-multiselect__count')?.textContent).toBe(text);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['message'],
  settings: ['debounce', 'filterErrorText', 'loadingText', 'name', 'noResultsText', 'nounOne', 'optional', 'valueLabel'],
});
