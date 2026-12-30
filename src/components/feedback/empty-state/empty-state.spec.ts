import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './empty-state.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './empty-state.samples.ts';

const role = (host: HTMLElement): string | null => inside(host, '[part="base"]').getAttribute('role');

describe('empty-state', () => {
  it('renders cf-empty-state with its defaults: an icon and nothing else', async () => {
    const host = await mount('<cf-empty-state></cf-empty-state>');
    expect([host.classList.contains('hydrated'), allInside(host, '[part]').length, role(host)]).toEqual([true, 3, null]);
  });

  it('has a heading of level 2, of level 1 for a whole page, and of the level that the page asks for', async () => {
    const host = await mountElement('cf-empty-state', { heading: 'No projects yet' });
    const seen = [inside(host, '[part="title"]').localName];
    for (const settings of [{ page: true }, { headingLevel: 4 }]) {
      Object.assign(host, settings);
      await rendered();
      seen.push(inside(host, '[part="title"]').localName);
    }
    expect(seen).toEqual(['h2', 'h1', 'h4']);
  });

  it('is compact for a small region such as a chart, when the page asks for that', async () => {
    const compact = await mount('<cf-empty-state compact heading="No data"></cf-empty-state>');
    const usual = await mount('<cf-empty-state heading="No data"></cf-empty-state>');
    expect([compact, usual].map((host) => inside(host, '[part="base"]').classList.contains('cf-empty-state--compact'))).toEqual([true, false]);
  });

  it('shows the suggestions of the page in every kind', async () => {
    const host = await mountElement('cf-empty-state', { suggestions: ['Ask the owner'] });
    expect(textsOf(host, 'li')).toEqual(['Ask the owner']);
  });
});

describe('an empty state for a search that found nothing', () => {
  it('tells the page once per press of the clear button, named for what it clears', async () => {
    const host = await mountElement('cf-empty-state', { kind: 'no-results', query: 'zzz' });
    const clears = heard(host, 'cf-clear');
    expect(textsOf(host, '[part="clear"]')).toEqual(['Clear search']);
    await click(inside(host, '[part="clear"]'));
    expect(clears).toEqual([null]);
    Reflect.set(host, 'filters', ['Open']);
    await rendered();
    expect([textsOf(host, '[part="clear"]'), textsOf(host, '[part="title"]')]).toEqual([
      ['Clear filters'],
      ['No results match "zzz" with these filters'],
    ]);
    Reflect.set(host, 'heading', 'No open orders');
    await rendered();
    expect(textsOf(host, '[part="title"]')).toEqual(['No open orders']);
  });

  it('cuts a long search in the title, and says what was searched or which filters are on', async () => {
    const host = await mountElement('cf-empty-state', { kind: 'no-results', query: 'x'.repeat(61), searched: 'all projects' });
    expect([textsOf(host, '[part="query"]'), textsOf(host, '[part="text"]')]).toEqual([[`"${'x'.repeat(60)}..."`], ['We searched all projects.']]);
    Object.assign(host, { query: 'x'.repeat(60), filters: ['Open', 'Mine'] });
    await rendered();
    expect([textsOf(host, '[part="query"]'), textsOf(host, '[part="text"]')]).toEqual([[`"${'x'.repeat(60)}"`], ['Open and Mine.']]);
  });

  it('suggests what fits the search and the filters, or what the page suggests', async () => {
    const host = await mountElement('cf-empty-state', { kind: 'no-results', query: 'zzz' });
    const seen = [textsOf(host, 'li').length];
    for (const settings of [{ filters: ['Open'] }, { query: '' }, { suggestions: ['Ask an admin'] }]) {
      Object.assign(host, settings);
      await rendered();
      seen.push(textsOf(host, 'li').length);
    }
    expect([seen, textsOf(host, 'li')]).toEqual([[3, 2, 3, 1], ['Ask an admin']]);
  });
});

describe('an empty state for content that failed to load', () => {
  it('tells the page once per press of Try again, and is an alert only in a region', async () => {
    const host = await mountElement('cf-empty-state', { kind: 'error', heading: 'Could not load' });
    const retries = heard(host, 'cf-retry');
    await click(inside(host, '[part="retry"]'));
    expect([retries, role(host)]).toEqual([[null], 'alert']);
    Object.assign(host, { page: true, retrying: true });
    await rendered();
    expect([role(host), inside(host, '[part="base"]').getAttribute('aria-busy')]).toEqual([null, 'true']);
  });

  it('has a link to the status of the service, and a time, only when it is given one', async () => {
    const host = await mountElement('cf-empty-state', { kind: 'error', reference: '7F3K' });
    expect([allInside(host, '[part="status"]').length, textsOf(host, '[part="reference"]')]).toEqual([0, ['Reference code 7F3K']]);
    Object.assign(host, { statusHref: '/status', time: '14:32 UTC' });
    await rendered();
    expect([Reflect.get(inside(host, '[part="status"]'), 'href'), textsOf(host, '[part="reference"]')]).toEqual([
      '/status',
      ['Reference code 7F3K at 14:32 UTC'],
    ]);
  });
});

checkContract(import.meta.dirname, samples, { settings: ['noun', 'query', 'reference', 'retrying', 'searched', 'statusHref', 'time'] });
