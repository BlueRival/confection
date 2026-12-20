import { describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './global-search.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, enter, heard, inside, leave, point, press, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './global-search.samples.ts';

const FOUND = [
  { label: 'Budget 2026', type: 'Report', href: '#budget-2026', description: 'Yearly planning' },
  { label: 'Budget review', type: 'Meeting', href: '#budget-review' },
  { label: 'Storefront launch', type: 'Project', href: '#storefront' },
  { label: 'Quarterly budget', type: 'Report', href: '#quarterly' },
];

interface SearchHost extends HTMLElement {
  value: string;
  open: boolean;
}

// The search field with its suggestions, its input, and the option that a screen reader is told is active.
async function search(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: SearchHost; input: HTMLInputElement; active: () => string | undefined }> {
  const host = await mountElement<SearchHost>('cf-global-search', { suggestions: FOUND, ...settings });
  const input = inside<HTMLInputElement>(host, 'input');
  const active = (): string | undefined => {
    const id = input.getAttribute('aria-activedescendant');
    return id === null ? undefined : (inside(host, `#${id}`).textContent ?? undefined);
  };
  return { host, input, active };
}

describe('global-search', () => {
  it('renders cf-global-search with its defaults', async () => {
    const host = await mount('<cf-global-search></cf-global-search>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('opens when enough is typed, groups the matches by type, and tells the page and a screen reader', async () => {
    const { host, input } = await search();
    const typed = heard(host, 'cf-search-input');
    await enter(input, 'b');
    expect(host.open).toBe(false);
    await enter(input, 'budget');
    expect([host.open, input.getAttribute('aria-expanded')]).toEqual([true, 'true']);
    expect(textsOf(host, '.cf-global-search__group-label')).toEqual(['Report', 'Meeting']);
    expect(textsOf(host, '[role="option"]')).toEqual([
      'Budget 2026Yearly planning',
      'Quarterly budget',
      'Budget review',
      'See all results for "budget"',
    ]);
    expect(textsOf(host, '[role="status"]')).toEqual(['3 suggestions available']);
    expect(typed).toEqual([{ query: 'b' }, { query: 'budget' }]);
    await enter(input, 'budgetx');
    expect(textsOf(host, '[role="status"]')).toEqual(['No suggestions']);
    expect(textsOf(host, '.cf-global-search__empty')).toEqual(['No suggestions. Press Enter to search all results.']);
  });

  it('moves with the arrow keys through the suggestions and the all results entry, and wraps around', async () => {
    const { input, active } = await search({ value: 'budget' });
    expect(active()).toBeUndefined();
    const steps: Array<string | undefined> = [];
    for (const key of ['ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowUp', 'ArrowUp']) {
      await press(input, key);
      steps.push(active());
    }
    expect(steps).toEqual([
      'Budget 2026Yearly planning',
      'Quarterly budget',
      'Budget review',
      'See all results for "budget"',
      undefined,
      'See all results for "budget"',
      'Budget review',
    ]);
    expect(inside(input.getRootNode() as HTMLElement, '[aria-selected="true"]').textContent).toBe('Budget review');
  });

  it('chooses the active suggestion with Enter, once, and goes nowhere when the page cancels it', async () => {
    const { host, input } = await search({ value: 'review' });
    const chosen = heard(host, 'cf-search-select');
    host.addEventListener('cf-search-select', (event) => event.preventDefault());
    await press(input, ['ArrowDown', 'Enter']);
    expect(chosen).toEqual([{ label: 'Budget review', type: 'Meeting', href: '#budget-review' }]);
    expect(host.open).toBe(false);
    expect(input.getAttribute('aria-expanded')).toBe('false');
  });

  it('sends the trimmed query with Enter on no suggestion and on the all results entry, and not when it is empty', async () => {
    const { host, input } = await search();
    const sent = heard(host, 'cf-search');
    host.addEventListener('cf-search', (event) => event.preventDefault());
    await press(input, 'Enter');
    expect(sent).toEqual([]);
    await enter(input, '  budget ');
    await press(input, 'Enter');
    await press(input, ['ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'Enter']);
    expect(sent).toEqual([{ query: 'budget' }, { query: 'budget' }]);
    expect(host.open).toBe(false);
    await click(inside(host, '.cf-global-search__submit'));
    expect(sent).toHaveLength(3);
  });

  it('goes to the results page and to the page of a suggestion, unless the page cancels the event', async () => {
    const assign = vi.spyOn(window.location, 'assign').mockImplementation(() => undefined);
    const { host, input } = await search({ value: 'budget', action: '/find', name: 'q' });
    await press(input, 'Enter');
    await press(input, ['ArrowDown', 'ArrowDown', 'Enter']);
    expect(assign.mock.calls.map(([url]) => String(url).replace(window.location.origin, ''))).toEqual(['/find?q=budget', '#quarterly']);
    for (const name of ['cf-search', 'cf-search-select']) {
      host.addEventListener(name, (event) => event.preventDefault());
    }
    await press(input, 'Enter');
    await press(input, ['ArrowDown', 'Enter']);
    expect(assign).toHaveBeenCalledTimes(2);
    assign.mockRestore();
  });

  it('shows no suggestion for too few letters, and names a group only when it has a type', async () => {
    const few = await search({ value: 'b', open: true });
    expect(allInside(few.host, '[role="option"]').filter((option) => option.textContent.startsWith('Budget'))).toEqual([]);
    const { host } = await search({ value: 'plain', open: true, suggestions: [{ label: 'Plain' }, { label: 'Plain report', type: 'Report' }] });
    const [plain, report] = allInside(host, '[role="group"]');
    expect(present(plain).hasAttribute('aria-labelledby')).toBe(false);
    expect(inside(host, `#${present(report).getAttribute('aria-labelledby')}`).textContent).toBe('Report');
  });

  it('closes with Escape, then clears the text with the next Escape, and closes with Tab', async () => {
    const { host, input } = await search({ value: 'budget' });
    const typed = heard(host, 'cf-search-input');
    await press(input, 'ArrowDown');
    expect(host.open).toBe(true);
    await press(input, 'Escape');
    expect([host.open, host.value, typed.length]).toEqual([false, 'budget', 0]);
    await press(input, 'Escape');
    expect([host.value, typed]).toEqual(['', [{ query: '' }]]);
    await enter(input, 'budget');
    await press(input, 'Tab');
    expect(host.open).toBe(false);
  });

  it('chooses the suggestion that is clicked, and opens on focus and closes when the focus leaves', async () => {
    const { host, input } = await search({ value: 'budget' });
    await send(input, new FocusEvent('focusin', { bubbles: true, composed: true }));
    expect(host.open).toBe(true);
    await leave(input, inside(host, 'button'));
    expect(host.open).toBe(true);
    await leave(input);
    expect(host.open).toBe(false);
    await press(input, 'ArrowDown');
    const chosen = heard(host, 'cf-search-select');
    host.addEventListener('cf-search-select', (event) => event.preventDefault());
    // A press on a suggestion leaves the focus in the field, or the list would close before the click.
    const presses = await Promise.all(allInside(host, '[role="option"]').map((option) => point(option, 'pointerdown')));
    expect(presses.map((one) => one.defaultPrevented)).toEqual([true, true, true, true]);
    await click(present(allInside(host, '[role="option"]')[2]));
    expect(chosen).toEqual([{ label: 'Budget review', type: 'Meeting', href: '#budget-review' }]);
    expect(host.open).toBe(false);
  });

  it('shows what the application gives when filter is off, and does nothing when it is disabled', async () => {
    const raw = await search({ value: 'zzz', filter: false });
    await press(raw.input, 'ArrowDown');
    expect(textsOf(raw.host, '[role="status"]')).toEqual(['4 suggestions available']);
    const off = await search({ value: 'budget', disabled: true });
    expect([off.input.disabled, inside<HTMLButtonElement>(off.host, 'button').disabled]).toEqual([true, true]);
  });

  it('follows what the page changes while the list is open: the count read aloud, and no option stays active', async () => {
    const { host, input, active } = await search({ value: 'budget', open: true });
    const status = (): string | undefined => textsOf(host, '[role="status"]')[0];
    const change = async (name: string, value: SettingValue): Promise<string | undefined> => {
      await press(input, 'ArrowDown');
      Reflect.set(host, name, value);
      await rendered();
      expect(active()).toBeUndefined();
      return status();
    };
    expect(status()).toBe('3 suggestions available');
    expect(await change('value', 'review')).toBe('1 suggestion available');
    expect(await change('filter', false)).toBe('4 suggestions available');
    expect(await change('suggestions', FOUND.slice(0, 1))).toBe('1 suggestion available');
    expect(await change('open', false)).toBe('');
  });

  it('sends the query by a click on the all results entry', async () => {
    const { host, input } = await search();
    const sent = heard(host, 'cf-search');
    host.addEventListener('cf-search', (event) => event.preventDefault());
    await enter(input, 'budget');
    await click(inside(host, '.cf-global-search__all'));
    expect(sent).toEqual([{ query: 'budget' }]);
  });
});

describe('global-search keys before the query is long enough', () => {
  it('keeps the list closed on the arrow keys until the query has enough characters', async () => {
    const { host, input } = await search({ value: 'b' });
    await press(input, 'ArrowDown');
    expect([host.open, input.getAttribute('aria-expanded')]).toEqual([false, 'false']);
  });
});

checkContract(import.meta.dirname, samples);
