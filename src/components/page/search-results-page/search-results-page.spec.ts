import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './search-result.tsx';
import './search-results-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, press, send, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './search-results-page.samples.ts';

describe('search-results-page', () => {
  it('renders cf-search-results-page with its defaults', async () => {
    const host = await mount('<cf-search-results-page></cf-search-results-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('search results page behavior', () => {
  const TYPES = [
    { value: 'all', label: 'All' },
    { value: 'Guide', label: 'Guides' },
  ];
  const RESULTS =
    '<cf-search-result type="Guide" heading="Firewall rules" href="#f" path="Guides" snippet="Every firewall has an owner"></cf-search-result>';

  // Types into the search field. The field is a child tag, so the text goes to its value.
  const type = (host: HTMLElement, text: string): Promise<Event> => {
    const field = inside(host, '[part="field"] cf-text-input');
    Reflect.set(field, 'value', text);
    return send(field, new Event('input', { bubbles: true }));
  };

  it('tells the page the trimmed query from the button, Enter and the form, and the draft follows a new query', async () => {
    const host = await mountElement('cf-search-results-page', { heading: 'Results', query: 'old' }, RESULTS);
    const searches = heard(host, 'cf-search');
    expect(Reflect.get(inside(host, '[part="field"] cf-text-input'), 'value')).toBe('old');
    await type(host, '  firewall ');
    await click(inside(host, '[part="search"] cf-button'));
    await press(inside(host, '[part="field"] cf-text-input'), 'Enter');
    await press(inside(host, '[part="field"] cf-text-input'), 'a');
    const submit = await send(inside(host, '[part="search"]'), new Event('submit', { bubbles: true, cancelable: true }));
    expect([searches, submit.defaultPrevented]).toEqual([[{ query: 'firewall' }, { query: 'firewall' }, { query: 'firewall' }], true]);
    Reflect.set(host, 'query', 'new');
    await send(host, new Event('x'));
    expect(Reflect.get(inside(host, '[part="field"] cf-text-input'), 'value')).toBe('new');
  });

  it('tells the page the chosen type from the select and from the radio group, and keeps it', async () => {
    const host = await mountElement<HTMLElement & { type: string }>('cf-search-results-page', { heading: 'Results', types: TYPES }, RESULTS);
    const filters = heard(host, 'cf-filter');
    const choose = (part: string, value: string): Promise<Event> => {
      const control = inside(host, `[part="${part}"] > *`);
      Reflect.set(control, 'value', value);
      return send(control, new Event('change', { bubbles: true }));
    };
    await choose('filter-select', 'Guide');
    await choose('filters', 'all');
    expect([filters, host.type]).toEqual([[{ type: 'Guide' }, { type: 'all' }], 'all']);
    expect(host.shadowRoot?.querySelector('[part="filters"]')).not.toBeNull();
    expect((await mountElement('cf-search-results-page', { heading: 'Results' }, RESULTS)).shadowRoot?.querySelector('[part="filters"]')).toBeNull();
  });

  it('shows the count as a status, numbers the list from start, and marks the query in the results', async () => {
    const host = await mountElement(
      'cf-search-results-page',
      { heading: 'Results', query: 'firewall', countText: '1 result for "firewall"', start: 11 },
      RESULTS,
    );
    expect([
      textsOf(host, '[part="count"]'),
      inside(host, '[part="count"]').getAttribute('role'),
      inside(host, '[part="list"]').getAttribute('start'),
      textsOf(host, '[part="match"]'),
    ]).toEqual([['1 result for "firewall"'], 'status', '11', ['Firewall', 'firewall']]);
  });

  it('shows the guidance instead of the list and the pagination when nothing matches', async () => {
    const host = await mountElement(
      'cf-search-results-page',
      { heading: 'Results', headingLevel: 2, noResultsHeading: 'Nothing found', noResultsText: 'Try again', types: TYPES },
      '<p slot="empty">Browse</p><cf-pagination slot="pagination"></cf-pagination>',
    );
    expect([textsOf(host, '#empty-title'), inside(host, '#empty-title').localName, textsOf(host, '[part="guidance"] .cf-empty-state__text')]).toEqual(
      [['Nothing found'], 'h3', ['Try again']],
    );
    expect(['list', 'pagination', 'filters'].map((part) => host.shadowRoot?.querySelector(`[part="${part}"]`))).toEqual([null, null, null]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
  settings: ['eyebrow', 'filterLabel', 'heading', 'noResultsHeading', 'noResultsText', 'query', 'selectLabel', 'type'],
  classes: ['cf-search-results-page__filters-legend'],
});
