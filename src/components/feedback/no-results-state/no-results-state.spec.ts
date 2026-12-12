import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './no-results-state.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './no-results-state.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, textsOf } from '../../../../spec-support/user.ts';

describe('no-results-state', () => {
  it('renders bx-no-results-state with its defaults', async () => {
    const host = await mount('<bx-no-results-state></bx-no-results-state>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('how a no results state is used', () => {
  it('tells the page once per press of the clear button, named for what it clears', async () => {
    const host = await mountElement('bx-no-results-state', { query: 'zzz' });
    const clears = heard(host, 'clear');
    expect(textsOf(host, '[part="clear"]')).toEqual(['Clear search']);
    await click(inside(host, '[part="clear"]'));
    expect(clears).toEqual([null]);
    Reflect.set(host, 'filters', ['Open']);
    await rendered();
    expect(textsOf(host, '[part="clear"]')).toEqual(['Clear filters']);
    expect(textsOf(host, '[part="title"]')).toEqual(['No results match "zzz" with these filters']);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['searched'],
  classes: ['bx-no-results-state__heading'],
});
