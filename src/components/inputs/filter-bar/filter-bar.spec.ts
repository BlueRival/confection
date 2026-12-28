import { afterEach, describe, expect, it, vi } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, enter, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './filter-bar.samples.ts';
import './filter-bar.tsx';
import '../multiselect/multiselect.tsx';
import '../time-picker/time-picker.tsx';
import '../../data-display/data-table/data-table.tsx';

const doNothing = (): void => undefined;

const FIELDS = `<input slot="search" name="q" aria-label="Search projects">
  <select name="environment" aria-label="Environment"><option value="">All</option><option value="prod">Production</option><option value="test">Test</option></select>
  <div name="team" id="team"></div>`;
const TEAMS = [
  { value: 'records', label: 'Records team' },
  { value: 'billing', label: 'Billing team' },
];

interface Controls {
  host: HTMLElement;
  search: HTMLInputElement;
  environment: HTMLSelectElement;
  team: HTMLElement;
}

// The bar over a search field, a native select, and a multi-choice control, with the bar's settings.
async function bar(settings: Record<string, SettingValue> = {}): Promise<Controls> {
  const host = await mountElement('cf-filter-bar', settings, FIELDS);
  const found = (selector: string): HTMLElement => {
    const element = host.querySelector<HTMLElement>(selector);
    if (element === null) {
      throw new Error(`No ${selector}`);
    }
    return element;
  };
  const [search, environment, team] = [found('[name="q"]'), found('select'), found('#team')];
  Reflect.set(team, 'options', TEAMS);
  Reflect.set(team, 'values', []);
  // Only the timers are mocks, so that the wait of the bar before it tells the page is done by the spec and not by the clock.
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
  return { host, search: search as HTMLInputElement, environment: environment as HTMLSelectElement, team };
}

const tags = (host: HTMLElement): string[] => textsOf(host, '[part="tag"]');
// Each act waits until the bar has told the page, which it does at the end of its debounce.
const settle = async <Settled>(act: Promise<Settled>): Promise<void> => {
  await act;
  await vi.advanceTimersByTimeAsync(0);
};
const choose = (select: HTMLSelectElement, value: string): Promise<void> => {
  select.value = value;
  return settle(send(select, new Event('change', { bubbles: true })));
};
const type = (field: HTMLElement, text: string): Promise<void> => settle(enter(field, text));
const press = (target: HTMLElement): Promise<void> => settle(click(target));

const row = (id: number, project: string, environmentOf: string, teamOf: string) => ({ id, project, environment: environmentOf, team: teamOf });

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('filter-bar', () => {
  it('renders cf-filter-bar with its defaults', async () => {
    const host = await mount('<cf-filter-bar></cf-filter-bar>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('shows a tag for each active filter and tells the page the filters with their exact detail', async () => {
    const { host, search, environment } = await bar({ noun: 'projects' });
    expect(allInside(host, '[role="search"] slot')).toHaveLength(2);
    const changes = heard(host, 'cf-filters-change');
    await type(search, 'storefront');
    await choose(environment, 'prod');
    expect(tags(host)).toEqual(['Search: storefront', 'Environment: Production']);
    expect(changes).toHaveLength(2);
    expect(changes[1]).toEqual({
      filters: [
        { name: 'q', label: 'Search', value: 'storefront', text: 'Search: storefront', search: true },
        { name: 'environment', label: 'Environment', value: 'prod', text: 'Environment: Production', search: false },
      ],
    });
    await choose(environment, '');
    expect(tags(host)).toEqual(['Search: storefront']);
    expect(changes[2]).toEqual({ filters: [expect.objectContaining({ name: 'q' })] });
  });

  it('waits for the debounce, and tells the page once with the last text', async () => {
    const { host, search } = await bar({ debounce: 300 });
    const changes = heard(host, 'cf-filters-change');
    search.value = 'sto';
    search.dispatchEvent(new Event('input', { bubbles: true }));
    await vi.advanceTimersByTimeAsync(200);
    search.value = 'store';
    search.dispatchEvent(new Event('input', { bubbles: true }));
    await vi.advanceTimersByTimeAsync(299);
    expect(changes).toHaveLength(0);
    await vi.advanceTimersByTimeAsync(1);
    expect(changes).toEqual([{ filters: [expect.objectContaining({ value: 'store' })] }]);
  });

  it('makes one tag for each chosen value of a multi-choice control, and removing a tag keeps the others', async () => {
    const { host, team } = await bar();
    const changes = heard(host, 'cf-filters-change');
    Reflect.set(team, 'values', ['records', 'billing']);
    await settle(send(team, new Event('change', { bubbles: true })));
    expect(tags(host)).toEqual(['team: Records team', 'team: Billing team']);
    await press(allInside(host, '[part="tag"]')[0] as HTMLElement);
    expect(Reflect.get(team, 'values')).toEqual(['billing']);
    expect(tags(host)).toEqual(['team: Billing team']);
    expect(changes).toHaveLength(2);
    expect(changes.at(-1)).toEqual({ filters: [{ name: 'team', label: 'team', value: 'billing', text: 'team: Billing team', search: false }] });
  });

  it('moves the focus to the tag at the place of the removed one, and to the search after Clear all', async () => {
    const { host, search, environment, team } = await bar();
    await type(search, 'storefront');
    await choose(environment, 'prod');
    Reflect.set(team, 'values', ['records']);
    await settle(send(team, new Event('change', { bubbles: true })));
    const focus = vi.spyOn(search, 'focus');
    await press(allInside(host, '[part="tag"]')[1] as HTMLElement);
    expect([environment.value, tags(host)]).toEqual(['', ['Search: storefront', 'team: Records team']]);
    expect(host.shadowRoot?.activeElement).toBe(allInside(host, '[part="tag"]')[1]);
    await press(allInside(host, '[part="tag"]')[1] as HTMLElement);
    expect(host.shadowRoot?.activeElement).toBe(allInside(host, '[part="tag"]')[0]);
    await choose(environment, 'prod');
    await choose(environment, 'test');
    expect(allInside(host, '[part="clear-all"]')).toHaveLength(1);
    await press(inside(host, '[part="clear-all"]'));
    expect([search.value, environment.value, tags(host), focus.mock.calls.length]).toEqual(['', '', [], 1]);
    expect(allInside(host, '[part="clear-all"]')).toEqual([]);
  });

  it('removes one tag when its button is clicked twice before the bar has drawn again', async () => {
    const { host, search, environment } = await bar();
    await type(search, 'storefront');
    await choose(environment, 'prod');
    const last = allInside(host, '[part="tag"]')[1] as HTMLElement;
    last.click();
    last.click();
    await settle(Promise.resolve());
    expect([search.value, environment.value, tags(host)]).toEqual(['storefront', '', ['Search: storefront']]);
  });

  it('shows Clear all for one search tag and not for one other filter', async () => {
    const { host, search, environment } = await bar();
    await choose(environment, 'prod');
    expect(allInside(host, '[part="clear-all"]')).toEqual([]);
    await choose(environment, '');
    await type(search, 'a');
    expect(allInside(host, '[part="clear-all"]')).toHaveLength(1);
  });

  it('says the count in a status: all, some of the total, and none that match', async () => {
    const { host, environment } = await bar({ noun: 'projects' });
    expect(allInside(host, '[part="count"]')).toEqual([]);
    const count = async (settings: Record<string, SettingValue>): Promise<string[]> => {
      for (const [name, value] of Object.entries(settings)) {
        Reflect.set(host, name, value);
      }
      await send(host, new Event('x'));
      return textsOf(host, '[part="count"]');
    };
    expect(await count({ total: 36 })).toEqual(['36 projects']);
    expect(await count({ count: 12 })).toEqual(['12 of 36 projects']);
    expect(await count({ count: 36 })).toEqual(['36 projects']);
    expect(await count({ count: 0 })).toEqual(['0 of 36 projects']);
    await choose(environment, 'prod');
    expect(textsOf(host, '[part="count"]')).toEqual(['No projects match']);
    expect(inside(host, '[part="count"]').getAttribute('role')).toBe('status');
  });

  it('counts results when the page names nothing it counts', async () => {
    const { host } = await bar({ total: 36, count: 12 });
    expect(textsOf(host, '[part="count"]')).toEqual(['12 of 36 results']);
  });

  it('puts the filters in a drawer behind a Filters button on a narrow container, with the number of tags', async () => {
    let resize: ResizeObserverCallback = doNothing;
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: ResizeObserverCallback) {
          resize = callback;
        }
        observe(): void {}
        unobserve(): void {}
        disconnect(): void {}
      },
    );
    const { host, search } = await bar({ count: 4 });
    const widen = (width: number): Promise<Event> => {
      resize([{ contentRect: { width } } as ResizeObserverEntry], {} as ResizeObserver);
      return send(host, new Event('x'));
    };
    expect(allInside(host, '[part="filters-button"]')).toEqual([]);
    await widen(800);
    expect(allInside(host, '[part="filters-button"]')).toEqual([]);
    await widen(799);
    const button = inside(host, '[part="filters-button"]');
    expect([button.textContent?.trim(), button.getAttribute('aria-expanded'), Reflect.get(inside(host, '[part="drawer"]'), 'open')]).toEqual([
      'Filters',
      'false',
      false,
    ]);
    await type(search, 'a');
    await click(inside(host, '[part="filters-button"]'));
    const opened = inside(host, '[part="filters-button"]');
    expect([opened.textContent?.trim(), opened.getAttribute('aria-expanded'), Reflect.get(inside(host, '[part="drawer"]'), 'open')]).toEqual([
      'Filters (1)',
      'true',
      true,
    ]);
    const done = inside(host, '[slot="footer"]');
    expect(done.textContent).toBe('Show 4 results');
    await click(done);
    expect(Reflect.get(inside(host, '[part="drawer"]'), 'open')).toBe(false);
    Reflect.set(host, 'count', 1);
    await send(host, new Event('x'));
    expect(inside(host, '[slot="footer"]').textContent).toBe('Show 1 result');
    Reflect.set(host, 'count', undefined);
    await send(host, new Event('x'));
    expect(inside(host, '[slot="footer"]').textContent).toBe('Show results');
  });

  it('names a chosen value by its label also when its options are in groups, and by the value itself when it has no option', async () => {
    const { host, team } = await bar();
    Reflect.set(team, 'options', [{ label: 'Finance', options: TEAMS }]);
    Reflect.set(team, 'values', ['billing', 'gone']);
    await settle(send(team, new Event('change', { bubbles: true })));
    expect(tags(host)).toEqual(['team: Billing team', 'team: gone']);
  });

  it('shows the choices that the page sets on a control by code later, and does not tell the page what the page did', async () => {
    const host = await mountElement('cf-filter-bar', {}, '<cf-multiselect name="team" label="Team"></cf-multiselect>');
    const changes = heard(host, 'cf-filters-change');
    const team = present(host.querySelector('cf-multiselect'));
    Reflect.set(team, 'options', TEAMS);
    Reflect.set(team, 'values', ['billing']);
    await vi.waitFor(() => expect(tags(host)).toEqual(['Team: Billing team']));
    Reflect.set(team, 'values', []);
    await vi.waitFor(() => expect(tags(host)).toEqual([]));
    expect(changes).toEqual([]);
  });

  it('stops telling the page once it is removed from the page', async () => {
    const { host, search } = await bar();
    const changes = heard(host, 'cf-filters-change');
    host.remove();
    await type(search, 'a');
    await settle(send(search, new Event('change', { bubbles: true })));
    expect(changes).toEqual([]);
  });

  it('shows the value of a time control in the tag as the control writes it', async () => {
    const host = await mountElement('cf-filter-bar', {}, '<cf-time-picker name="start" label="Start" value="09:00"></cf-time-picker>');
    expect(tags(host).join()).toContain('9:00 a.m.');
  });

  it('filters the table it names, counts its rows, and follows rows and a table that come later', async () => {
    const { host, search, environment, team } = await bar({ table: '#projects', noun: 'projects' });
    team.setAttribute('aria-label', 'Team');
    expect(textsOf(host, '[part="count"]')).toEqual([]);
    const table = document.createElement('cf-data-table');
    Object.assign(table, {
      id: 'projects',
      columns: ['project', 'environment', 'team'].map((key) => ({ key, label: key })),
      rows: [row(1, 'store', 'Production', 'Records team'), row(2, 'store', 'Test', 'Billing team'), row(3, 'orders', 'Production', 'Other')],
    });
    host.after(table);
    const projects = (): string[] => allInside(table, '[part="row"] th').map((cell) => cell.textContent);
    // The table draws first and then the bar.
    const counted = async (text: string): Promise<void> => {
      await rendered();
      await rendered();
      expect(textsOf(host, '[part="count"]')).toEqual([text]);
    };
    await counted('3 projects');
    await type(search, 'STORE');
    await counted('2 of 3 projects');
    await choose(environment, 'prod');
    await counted('1 of 3 projects');
    expect(projects()).toEqual(['store']);
    await press(present(allInside(host, '[part="clear-all"]')[0]));
    Reflect.set(team, 'values', ['records', 'billing']);
    await settle(send(team, new Event('change', { bubbles: true })));
    await counted('2 of 3 projects');
    Reflect.set(table, 'rows', [row(4, 'late', 'Test', 'Records team')]);
    await counted('1 projects');
    expect(projects()).toEqual(['late']);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['drawer', 'filters-button'],
  settings: ['debounce', 'table'],
  classes: ['cf-filter-bar__filters--stacked'],
});
