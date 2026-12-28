import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './drill-down.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import '../../navigation/breadcrumb/breadcrumb.tsx';
import '../../inputs/select/select.tsx';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './drill-down.samples.ts';

const doNothing = (): void => undefined;

const FILTERS = [
  { value: 'all', label: 'All teams', text: 'all teams' },
  { value: 'data', label: 'Data team' },
];
const FIGURES =
  '<a id="open-data" href="#data">Data team</a><a id="plain" href="https://example.com/">Elsewhere</a><a id="bare" href="#">Top</a><button id="b">Other</button>';

interface DrillHost extends HTMLElement {
  level: string;
  heading: string;
  filter: string;
  trail: Array<{ id: string; title: string; filter?: string; scroll?: number }>;
}

// The drill-down at the level "teams" with links in its figures, and the link by id.
async function drill(settings: Record<string, SettingValue> = {}): Promise<{ host: DrillHost; link: (id: string) => HTMLElement }> {
  const host = await mountElement<DrillHost>(
    'cf-drill-down',
    { heading: 'Spend', level: 'teams', period: 'November 2026', filters: FILTERS, filter: 'all', ...settings },
    FIGURES,
  );
  return { host, link: (id) => present(host.querySelector<HTMLElement>(`#${id}`)) };
}

// The drill-down with the blocks of its levels, and the ids of the blocks that it shows.
const withBlocks = async (html: string, settings: Record<string, SettingValue> = {}): Promise<{ host: DrillHost; shown: () => string[] }> => {
  const host = await mountElement<DrillHost>('cf-drill-down', settings, html);
  const shown = (): string[] => [...host.querySelectorAll<HTMLElement>('[data-level]')].filter((one) => !one.hidden).map((one) => one.id);
  return { host, shown };
};
const filtered = (id: string, filter: string): string => `<div id="${id}" data-level="teams" ${filter}></div>`;

afterEach(() => {
  vi.restoreAllMocks();
});

let scrolled: (top: number) => void = doNothing;

describe('drill-down', () => {
  it('renders cf-drill-down with its defaults', async () => {
    const host = await mount('<cf-drill-down></cf-drill-down>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('opens the level of a link in the figures, keeps the trail and the filter, moves the focus to the title, and tells the page once', async () => {
    const { host, link } = await drill({ eyebrow: 'Costs' });
    const opens = heard(host, 'cf-drill-open');
    const open = await click(link('open-data'));
    expect(open.defaultPrevented).toBe(true);
    expect([host.level, host.heading, host.getAttribute('level')]).toEqual(['data', 'Data team', 'data']);
    expect(host.trail).toEqual([{ id: 'teams', title: 'Spend', filter: 'all', scroll: 0 }]);
    expect(opens).toEqual([{ level: 'data', title: 'Data team', trail: host.trail, filter: 'all' }]);
    expect(host.shadowRoot?.activeElement).toBe(inside(host, '[part="title"]'));
    expect(document.title).toBe('Data team');
    expect(Reflect.get(inside(host, 'cf-breadcrumb'), 'trail')).toEqual([{ text: 'Spend', href: '#level-0' }, { text: 'Data team' }]);
  });

  it('leaves links that are not a level, and other clicks, alone', async () => {
    const { host, link } = await drill();
    const opens = heard(host, 'cf-drill-open');
    for (const id of ['plain', 'bare', 'b']) {
      await click(link(id));
    }
    expect([opens.length, host.level, host.trail]).toEqual([0, 'teams', []]);
    expect(inside(host, '[part="title"]').tagName).toBe('H1');
  });

  it('returns to a level from the breadcrumb, with its filter, and tells the page', async () => {
    const trail = [
      { id: 'teams', title: 'Spend', filter: 'all' },
      { id: 'data', title: 'Data team', filter: 'data' },
    ];
    const { host } = await drill({ heading: 'Compute', level: 'compute', filter: 'data', trail });
    const backs = heard(host, 'cf-drill-back');
    const crumb = inside(inside(host, 'cf-breadcrumb'), 'a[href="#level-0"]');
    const event = await click(crumb);
    expect(event.defaultPrevented).toBe(true);
    expect([host.level, host.heading, host.filter, host.trail]).toEqual(['teams', 'Spend', 'all', []]);
    expect(backs).toEqual([{ level: 'teams', title: 'Spend', trail: [], filter: 'all' }]);
    expect(host.shadowRoot?.querySelector('cf-breadcrumb')).toBeNull();
  });

  it('returns one level with the browser Back button, and does nothing at the top', async () => {
    const { host, link } = await drill();
    const backs = heard(host, 'cf-drill-back');
    await send(window, new PopStateEvent('popstate'));
    expect(backs).toHaveLength(0);
    await click(link('open-data'));
    await send(window, new PopStateEvent('popstate'));
    expect([host.level, host.heading, host.trail, backs.length]).toEqual(['teams', 'Spend', [], 1]);
    host.trail = [
      { id: 'a', title: 'A' },
      { id: 'b', title: 'B' },
    ];
    await send(window, new PopStateEvent('popstate'));
    expect([host.level, host.trail.map((one) => one.id)]).toEqual(['b', ['a']]);
  });

  it('puts the page back at the scroll position of the level it returns to', async () => {
    const done = new Promise<number>((resolve) => {
      scrolled = resolve;
    });
    vi.spyOn(window, 'scrollTo').mockImplementation((_x: number, y: number) => {
      if (y !== 0) {
        scrolled(y);
      }
    });
    const { host } = await drill({ trail: [{ id: 'top', title: 'Top', filter: 'all', scroll: 340 }] });
    await click(inside(inside(host, 'cf-breadcrumb'), 'a[href="#level-0"]'));
    expect(await done).toBe(340);
  });

  it('says the period and the filter in the context line, with the label when a choice has no text', async () => {
    const { host } = await drill();
    expect(textsOf(host, '.cf-drill-down__context-text')).toEqual(['November 2026, all teams']);
    host.filter = 'data';
    await send(host, new Event('x'));
    expect(textsOf(host, '.cf-drill-down__context-text')).toEqual(['November 2026, Data team']);
  });

  it('tells the page the new filter, and shows no field for it when it is fixed or has no choices', async () => {
    const { host } = await drill();
    const changes = heard(host, 'cf-filter-change');
    const select = inside(host, 'cf-select');
    Reflect.set(select, 'value', 'data');
    await send(select, new Event('change', { bubbles: true }));
    expect([host.filter, changes]).toEqual(['data', [{ filter: 'data' }]]);
    const fixed = await drill({ fixedFilter: true });
    expect(fixed.host.shadowRoot?.querySelector('cf-select')).toBeNull();
    const none = await drill({ filters: [], filter: '', period: '' });
    expect(none.host.shadowRoot?.querySelector('[part="context"]')).toBeNull();
  });

  describe('with its levels as blocks', () => {
    const TWO =
      '<div id="top" data-level="teams" data-title="Spend by team"><a href="#data">Data</a></div><div id="deep" data-level="data" data-title="Data team">Two</div>';

    it('starts at the first block, with its title', async () => {
      const { host, shown } = await withBlocks(TWO);
      expect([host.level, host.heading, shown()]).toEqual(['teams', 'Spend by team', ['top']]);
    });

    it('shows the block of the level that a link opens, takes its title, and returns', async () => {
      const { host, shown } = await withBlocks(TWO);
      await click(present(host.querySelector<HTMLElement>('a')));
      expect([host.heading, shown()]).toEqual(['Data team', ['deep']]);
      await send(window, new PopStateEvent('popstate'));
      expect([host.heading, shown()]).toEqual(['Spend by team', ['top']]);
    });

    it('shows the block of the chosen filter, and a block without a filter with every choice', async () => {
      const { host, shown } = await withBlocks(filtered('a', 'data-filter="all"') + filtered('b', 'data-filter="data"') + filtered('c', ''), {
        filters: FILTERS,
        filter: 'all',
      });
      expect(shown()).toEqual(['a', 'c']);
      host.filter = 'data';
      await send(host, new Event('x'));
      expect(shown()).toEqual(['b', 'c']);
    });

    it('shows a block that the page adds for a level loaded later', async () => {
      const { host, shown } = await withBlocks('<div id="top" data-level="teams" data-title="Spend"><a href="#later">Later</a></div>');
      await click(present(host.querySelector<HTMLElement>('a')));
      expect([host.heading, shown()]).toEqual(['Later', []]);
      host.insertAdjacentHTML('beforeend', '<div id="new" data-level="later"></div><div id="other" data-level="else"></div>');
      await send(inside(host, 'slot'), new Event('slotchange'));
      expect(shown()).toEqual(['new']);
    });
  });

  it('draws the heading at the level that is set', async () => {
    const { host } = await drill({ headingLevel: 3 });
    expect(inside(host, '[part="title"]').tagName).toBe('H3');
  });

  it('does nothing when a click is on the breadcrumb but not on a link to a level', async () => {
    const { host } = await drill({ trail: [{ id: 'top', title: 'Top', filter: 'all' }] });
    const backs = heard(host, 'cf-drill-back');
    const event = await click(inside(host, 'cf-breadcrumb'));
    expect([event.defaultPrevented, backs.length, host.level, host.trail.length]).toEqual([false, 0, 'teams', 1]);
  });

  it('does nothing when the level of a link on the breadcrumb is gone from the trail before the click', async () => {
    const { host } = await drill({ trail: [{ id: 'top', title: 'Top', filter: 'all' }] });
    const backs = heard(host, 'cf-drill-back');
    const crumb = inside(inside(host, 'cf-breadcrumb'), 'a[href="#level-0"]');
    host.trail = [];
    await click(crumb);
    expect([backs.length, host.level, host.heading]).toEqual([0, 'teams', 'Spend']);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['filter', 'filterLabel', 'fixedFilter'],
  classes: ['cf-drill-down__item', 'cf-drill-down__link'],
});
