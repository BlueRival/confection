import { describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './filtering-and-search.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, enter, heard, inside, press, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './filtering-and-search.samples.ts';

interface BarHost extends HTMLElement {
  q: string;
  countText: string;
  open: boolean;
  applied: Array<{ key: string; label: string }>;
  focusSearch(): Promise<void>;
}

const TAGS = [
  { key: 'q', label: 'Search: storefront' },
  { key: 'team', label: 'Team: Records team' },
  { key: 'environment', label: 'Environment: Production' },
];
const FILTERS = '<button slot="filters" id="first">Team</button><button slot="filters">Environment</button>';

// The bar with these settings and a filter in its slot, and the page that takes a tag off when told to remove one.
async function bar(settings: Record<string, SettingValue> = {}, html = FILTERS): Promise<BarHost> {
  const host = await mountElement<BarHost>('cf-filtering-and-search', settings, html);
  host.addEventListener('cf-filter-remove', (event) => {
    host.applied = host.applied.filter((tag) => tag.key !== (event as CustomEvent<{ key: string }>).detail.key);
  });
  host.addEventListener('cf-clear-all', () => {
    host.applied = [];
  });
  return host;
}

const tags = (host: HTMLElement): HTMLElement[] => allInside(host, '[part="tag"]');

describe('filtering-and-search', () => {
  it('renders cf-filtering-and-search with its defaults', async () => {
    const host = await mount('<cf-filtering-and-search></cf-filtering-and-search>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('tells the page the search text on each input, and keeps it in q', async () => {
    const host = await bar();
    const changes = heard(host, 'cf-search-change');
    const field = inside(host, '[part="search"] cf-text-input');
    await enter(field, 'stor');
    await enter(field, 'storefront');
    expect(changes).toEqual([{ value: 'stor' }, { value: 'storefront' }]);
    expect(host.q).toBe('storefront');
  });

  it('opens the filters with the button, moves the focus to the first filter, and closes with Done and with Escape', async () => {
    const host = await bar();
    const button = inside(host, '[part="filters-button"]');
    expect([button.getAttribute('aria-expanded'), button.getAttribute('aria-controls'), host.open]).toEqual(['false', 'filters-panel', false]);
    await click(button);
    expect([button.getAttribute('aria-expanded'), host.open, host.hasAttribute('open'), document.activeElement?.id]).toEqual([
      'true',
      true,
      true,
      'first',
    ]);
    const focus = vi.spyOn(button, 'focus');
    await click(inside(host, '[part="done"]'));
    expect([host.open, button.getAttribute('aria-expanded'), focus.mock.calls.length]).toEqual([false, 'false', 1]);
    await click(button);
    const escape = await press(inside(host, '[part="panel"]'), 'Escape');
    expect([host.open, escape.defaultPrevented, focus.mock.calls.length]).toEqual([false, false, 2]);
    await press(inside(host, '[part="panel"]'), 'Escape');
    expect(focus).toHaveBeenCalledTimes(2);
  });

  it('draws no Filters button or panel without filters, and counts the tags on the button', async () => {
    const plain = await bar({}, '');
    expect([allInside(plain, '[part="filters-button"]'), allInside(plain, '[part="panel"]')]).toEqual([[], []]);
    const host = await bar({ applied: TAGS });
    expect(textsOf(host, '[part="filters-button"]')).toEqual(['Filters (3)']);
    host.applied = [];
    await click(inside(host, '[part="filters-button"]'));
    expect(textsOf(host, '[part="filters-button"]')).toEqual(['Filters']);
  });

  it('removes a tag, tells the page its key once, and moves the focus to the tag now at its place', async () => {
    const host = await bar({ applied: TAGS });
    const removed = heard(host, 'cf-filter-remove');
    expect(tags(host).map((tag) => tag.getAttribute('aria-label'))).toEqual(TAGS.map((tag) => `Remove filter: ${tag.label}`));
    await click(tags(host)[1] as HTMLElement);
    expect(removed).toEqual([{ key: 'team' }]);
    expect(textsOf(host, '[part="tag"]')).toEqual(['Search: storefront', 'Environment: Production']);
    expect(host.shadowRoot?.activeElement).toBe(tags(host)[1]);
    await click(tags(host)[1] as HTMLElement);
    expect(host.shadowRoot?.activeElement).toBe(tags(host)[0]);
  });

  it('moves no focus when the page keeps the tags, and the focus goes to the search when the last tag is removed', async () => {
    const host = await mountElement<BarHost>('cf-filtering-and-search', { applied: TAGS.slice(0, 2) });
    const search = inside(host, '[part="search"] cf-text-input');
    const focus = vi.spyOn(search, 'focus');
    await click(tags(host)[1] as HTMLElement);
    expect([host.shadowRoot?.activeElement, focus.mock.calls.length]).toEqual([null, 0]);
    host.addEventListener('cf-filter-remove', () => {
      host.applied = [];
    });
    await click(tags(host)[1] as HTMLElement);
    expect(focus).toHaveBeenCalledTimes(1);
  });

  it('shows Clear all only from two tags, tells the page once, and moves the focus to the search', async () => {
    const host = await bar({ applied: TAGS.slice(0, 1) });
    expect(allInside(host, '[part="clear-all"]')).toEqual([]);
    host.applied = TAGS;
    await rendered();
    const cleared = heard(host, 'cf-clear-all');
    const focus = vi.spyOn(inside(host, '[part="search"] cf-text-input'), 'focus');
    await click(inside(host, '[part="clear-all"]'));
    expect([cleared.length, host.applied, allInside(host, '[part="applied"]'), focus.mock.calls.length]).toEqual([1, [], [], 1]);
  });

  it('says the result count in a status, only when there is one, and shows the results only when there are some', async () => {
    const host = await bar({}, '<p slot="">Rows</p>');
    expect(allInside(host, '[part="count"]')).toEqual([]);
    host.countText = '4 projects';
    await rendered();
    expect([textsOf(host, '[part="count"]'), inside(host, '[part="count"]').getAttribute('role')]).toEqual([['4 projects'], 'status']);
    expect(allInside(host, '[part="results"]')).toHaveLength(1);
    const empty = await bar({}, '');
    expect(allInside(empty, '[part="results"]')).toEqual([]);
  });

  it('moves the focus to the search field with focusSearch', async () => {
    const host = await bar();
    const focus = vi.spyOn(inside(host, '[part="search"] cf-text-input'), 'focus');
    await host.focusSearch();
    expect(focus).toHaveBeenCalledTimes(1);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['q', 'searchLabel', 'searchPlaceholder'],
  classes: ['cf-filtering-and-search__filter'],
});
