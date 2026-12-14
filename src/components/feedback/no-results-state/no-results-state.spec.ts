import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './no-results-state.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './no-results-state.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, textsOf } from '../../../../spec-support/user.ts';

describe('no-results-state', () => {
  it('renders cf-no-results-state with its defaults', async () => {
    const host = await mount('<cf-no-results-state></cf-no-results-state>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('how a no results state is used', () => {
  it('tells the page once per press of the clear button, named for what it clears', async () => {
    const host = await mountElement('cf-no-results-state', { query: 'zzz' });
    const clears = heard(host, 'clear');
    expect(textsOf(host, '[part="clear"]')).toEqual(['Clear search']);
    await click(inside(host, '[part="clear"]'));
    expect(clears).toEqual([null]);
    Reflect.set(host, 'filters', ['Open']);
    await rendered();
    expect(textsOf(host, '[part="clear"]')).toEqual(['Clear filters']);
    expect(textsOf(host, '[part="title"]')).toEqual(['No results match "zzz" with these filters']);
  });

  it('cuts a long search in the title, and says what was searched or which filters are on', async () => {
    const host = await mountElement('cf-no-results-state', { query: 'x'.repeat(61), searched: 'all projects' });
    expect([textsOf(host, '[part="query"]'), textsOf(host, '[part="text"]')]).toEqual([[`"${'x'.repeat(60)}..."`], ['We searched all projects.']]);
    Object.assign(host, { query: 'x'.repeat(60), filters: ['Open', 'Mine'] });
    await rendered();
    expect([textsOf(host, '[part="query"]'), textsOf(host, '[part="text"]')]).toEqual([[`"${'x'.repeat(60)}"`], ['Open and Mine.']]);
  });

  it('shows the suggestions of the page in place of its own', async () => {
    const host = await mountElement('cf-no-results-state', { query: 'zzz' });
    expect(textsOf(host, 'li')).toHaveLength(3);
    Reflect.set(host, 'suggestions', ['Ask an admin']);
    await rendered();
    expect(textsOf(host, 'li')).toEqual(['Ask an admin']);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['searched'],
  classes: ['cf-no-results-state__heading'],
});
