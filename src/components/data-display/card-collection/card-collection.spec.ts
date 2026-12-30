import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
import './card-collection.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './card-collection.samples.ts';

describe('card-collection', () => {
  it('renders cf-card-collection with its defaults', async () => {
    const host = await mount('<cf-card-collection></cf-card-collection>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const CARDS = [
  { title: 'Beta', rank: 2, updated: 'b' },
  { title: 'alpha 10', rank: 10 },
  { title: 'Alpha 9', rank: 1, updated: 'a' },
  { title: 'Gamma', rank: 2 },
];
const SORTS = [
  { value: 'title', label: 'Name', key: 'title', direction: 'ascending' },
  { value: 'rank', label: 'Rank, high first', key: 'rank', direction: 'descending' },
  { value: 'updated', label: 'Updated', key: 'updated', direction: 'ascending' },
];
const collection = (settings: Record<string, SettingValue> = {}): Promise<HTMLElement> =>
  mountElement('cf-card-collection', { cards: CARDS, sortOptions: SORTS, sort: 'title', ...settings });
const titles = (host: HTMLElement): string[] => textsOf(host, '[part="link"]');
async function choose(host: HTMLElement, value: string): Promise<void> {
  const select = inside<HTMLSelectElement>(host, '[part="sort"]');
  select.value = value;
  await send(select, new Event('change', { bubbles: true }));
}

describe('card-collection behavior', () => {
  it('sorts the cards by the chosen option and tells the page: names in natural order, numbers by size, descending, and cards without the key last', async () => {
    const host = await collection();
    const sorts = heard(host, 'cf-sort');
    expect(titles(host)).toEqual(['Alpha 9', 'alpha 10', 'Beta', 'Gamma']);
    await choose(host, 'rank');
    expect(titles(host)).toEqual(['alpha 10', 'Beta', 'Gamma', 'Alpha 9']);
    await choose(host, 'updated');
    expect(titles(host)).toEqual(['Alpha 9', 'Beta', 'alpha 10', 'Gamma']);
    expect(sorts).toEqual([
      { value: 'rank', key: 'rank', direction: 'descending' },
      { value: 'updated', key: 'updated', direction: 'ascending' },
    ]);
    expect(host.getAttribute('sort')).toBe('updated');
  });

  it('sorts by the label of the status, with cards that have no status last', async () => {
    const cards = [
      { title: 'None' },
      { title: 'Paid', status: { label: 'Paid', tone: 'good' } },
      { title: 'Late', status: { label: 'Late', tone: 'bad' } },
    ];
    const host = await collection({ cards, sortOptions: [{ value: 'status', label: 'Status', key: 'status' }], sort: 'status' });
    expect(titles(host)).toEqual(['Late', 'Paid', 'None']);
  });

  it('leaves the order to the server but still tells the page the choice', async () => {
    const host = await collection({ serverSide: true });
    const sorts = heard(host, 'cf-sort');
    await choose(host, 'rank');
    expect(titles(host)).toEqual(['Beta', 'alpha 10', 'Alpha 9', 'Gamma']);
    expect(sorts).toEqual([{ value: 'rank', key: 'rank', direction: 'descending' }]);
  });

  it('shows the sort control only when there is a choice, with the chosen option selected', async () => {
    expect(allInside(await collection({ sortOptions: [SORTS[0]] }), '[part="sort"]')).toEqual([]);
    const host = await collection({ sort: 'rank' });
    expect(inside<HTMLSelectElement>(host, '[part="sort"]').value).toBe('rank');
    expect(textsOf(host, 'option')).toEqual(['Name', 'Rank, high first', 'Updated']);
  });

  it('counts the cards with the plural word, the singular word, or the plural word without its s', async () => {
    expect(textsOf(await collection({ noun: 'resources' }), '[part="count"]')).toEqual(['4 resources']);
    expect(textsOf(await collection({ noun: 'resources', cards: [CARDS[0]] }), '[part="count"]')).toEqual(['1 resource']);
    expect(textsOf(await collection({ noun: 'people', nounSingular: 'person', cards: [CARDS[0]] }), '[part="count"]')).toEqual(['1 person']);
    expect(textsOf(await collection({ cards: [] }), '[part="count"]')).toEqual(['0 items']);
  });

  it('shows each card with its link, eyebrow, description, status, and meta, and no footer when it has neither', async () => {
    const host = await collection({
      sortOptions: [],
      cards: [
        { title: 'Full', href: '/full', eyebrow: 'Guide', description: 'About it', status: { label: 'Live', tone: 'success' }, meta: '3 min' },
        { title: 'Bare' },
      ],
    });
    const [full, bare] = allInside(host, '[part="card"]');
    expect(inside(present(full), '[part="link"]').getAttribute('href')).toBe('/full');
    expect(textsOf(present(full), '.cf-card__eyebrow, .cf-card__body, .cf-card__footer')).toEqual(['Guide', 'About it', '3 min']);
    const status = inside(present(full), 'cf-tag');
    expect(['label', 'tone', 'mark'].map((name) => Reflect.get(status, name) ?? status.getAttribute(name))).toEqual(['Live', 'success', 'tone']);
    expect(inside(present(bare), '[part="link"]').getAttribute('href')).toBe('#');
    expect(allInside(present(bare), '.cf-card__footer, .cf-card__body, .cf-card__eyebrow')).toEqual([]);
  });

  it('names the list and shows the empty message instead of a list when there are no cards', async () => {
    const named = await collection({ label: 'Resources' });
    expect(inside(named, '[part="list"]').getAttribute('aria-label')).toBe('Resources');
    const empty = await collection({ cards: [], emptyMessage: 'No resources yet.' });
    expect([textsOf(empty, '[part="empty"]'), allInside(empty, '[part="list"]')]).toEqual([['No resources yet.'], []]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['emptyMessage', 'nounSingular'],
});
