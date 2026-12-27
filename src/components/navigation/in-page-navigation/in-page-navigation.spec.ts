import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './in-page-navigation.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './in-page-navigation.samples.ts';

const ITEMS = [
  { id: 'one', label: 'One' },
  { id: 'two', label: 'Two', level: 3 },
  { id: 'three', label: 'Three' },
];

interface NavHost extends HTMLElement {
  current: string;
  items: SettingValue[];
}

// An IntersectionObserver that the test drives: it records what is watched and lets the test report what is in view.
class MockObserver implements IntersectionObserver {
  static made: MockObserver[] = [];
  readonly root = null;
  readonly rootMargin = '';
  readonly scrollMargin = '';
  readonly thresholds: readonly number[] = [];
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
  watched: Element[] = [];
  disconnected = false;
  constructor(private readonly callback: IntersectionObserverCallback) {
    MockObserver.made.push(this);
  }
  observe(target: Element): void {
    this.watched.push(target);
  }
  unobserve(): void {}
  disconnect(): void {
    this.disconnected = true;
  }
  see(inView: readonly string[], out: readonly string[] = []): void {
    const entry = (id: string, isIntersecting: boolean): IntersectionObserverEntry =>
      ({ target: present(this.watched.find((one) => one.id === id)), isIntersecting }) as IntersectionObserverEntry;
    this.callback([...inView.map((id) => entry(id, true)), ...out.map((id) => entry(id, false))], this);
  }
}
const latest = (): MockObserver => present(MockObserver.made.at(-1));

// The page with a heading for each item, and the navigation on top of it.
async function page(settings: Record<string, SettingValue> = {}): Promise<{ host: NavHost; headings: HTMLElement[] }> {
  vi.stubGlobal('IntersectionObserver', MockObserver);
  // In this DOM the document is not an instance of the global Document, which it is in a browser.
  vi.stubGlobal('Document', document.constructor);
  MockObserver.made = [];
  const headings = ITEMS.map((item) => Object.assign(document.createElement('h2'), { id: item.id }));
  const host = await mountElement<NavHost>('cf-in-page-navigation', { items: ITEMS, ...settings });
  document.body.append(...headings);
  host.items = [...ITEMS];
  await send(host, new Event('x'));
  return { host, headings };
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  history.replaceState(null, '', '#');
});

const scrollTo = async (y: number): Promise<void> => {
  vi.spyOn(window, 'scrollY', 'get').mockReturnValue(y);
  await send(window, new Event('scroll'));
};

describe('in-page-navigation', () => {
  it('renders cf-in-page-navigation with its defaults', async () => {
    const host = await mount('<cf-in-page-navigation></cf-in-page-navigation>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('lists the items as links, nests level 3, and names the navigation by its label or heading', async () => {
    const host = await mountElement<NavHost>('cf-in-page-navigation', { items: ITEMS, current: 'two' });
    expect(textsOf(host, 'a')).toEqual(['One', 'Two', 'Three']);
    expect(allInside(host, 'a').map((link) => link.getAttribute('href'))).toEqual(['#one', '#two', '#three']);
    expect(allInside(host, 'li').map((item) => item.classList.contains('cf-in-page-navigation__item--nested'))).toEqual([false, true, false]);
    expect(allInside(host, 'a').map((link) => link.getAttribute('aria-current'))).toEqual([null, 'location', null]);
    expect([textsOf(host, 'p')[0], inside(host, 'nav').getAttribute('aria-label')]).toEqual(['On this page', 'On this page']);
    host.setAttribute('label', 'Guide');
    host.setAttribute('heading', 'In this guide');
    await send(host, new Event('x'));
    expect([textsOf(host, 'p')[0], inside(host, 'nav').getAttribute('aria-label')]).toEqual(['In this guide', 'Guide']);
  });

  it('shows no links when there are no items', async () => {
    const host = await mountElement<NavHost>('cf-in-page-navigation');
    expect(allInside(host, 'a')).toHaveLength(0);
  });

  it('goes to the section of a clicked link, puts the focus on it, sets the address, and tells the page once', async () => {
    const { host, headings } = await page();
    const scrolled = vi.spyOn(present(headings[2]), 'scrollIntoView').mockImplementation(() => {});
    const changes = heard(host, 'cf-section-change');
    const link = present(allInside(host, 'a')[2]);
    const first = await click(link);
    expect(first.defaultPrevented).toBe(true);
    expect(scrolled).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
    expect([document.activeElement, present(headings[2]).getAttribute('tabindex'), location.hash]).toEqual([headings[2], '-1', '#three']);
    expect([host.current, link.getAttribute('aria-current')]).toEqual(['three', 'location']);
    await click(link);
    expect(changes).toEqual([{ id: 'three' }]);
  });

  it('goes to the section at once for a reader who wants less motion', async () => {
    const { host, headings } = await page();
    const scrolled = vi.spyOn(present(headings[0]), 'scrollIntoView').mockImplementation(() => {});
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList);
    await click(present(allInside(host, 'a')[0]));
    expect(scrolled).toHaveBeenCalledWith({ behavior: 'auto', block: 'start' });
  });

  it('leaves a link alone when the page has no such section', async () => {
    const host = await mountElement<NavHost>('cf-in-page-navigation', { items: [{ id: 'nowhere', label: 'Nowhere' }] });
    const changes = heard(host, 'cf-section-change');
    const clicked = await click(inside(host, 'a'));
    expect([clicked.defaultPrevented, host.current, changes.length]).toEqual([false, '', 0]);
  });

  it('marks the first listed section that is in view, and tells the page once for each change', async () => {
    const { host } = await page();
    const changes = heard(host, 'cf-section-change');
    latest().see(['three', 'two']);
    await send(host, new Event('x'));
    expect(host.current).toBe('two');
    latest().see(['one']);
    latest().see([], ['one']);
    latest().see(['three'], ['two']);
    await send(host, new Event('x'));
    expect(host.current).toBe('three');
    expect(changes).toEqual([{ id: 'two' }, { id: 'one' }, { id: 'two' }, { id: 'three' }]);
  });

  it('marks the last section above the view while no heading is in view, and what the page chose when there is none', async () => {
    const { host, headings } = await page({ current: 'one' });
    const place = (tops: readonly number[]): void =>
      headings.forEach((heading, index) => vi.spyOn(heading, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, tops[index], 100, 20)));
    place([-900, -300, 500]);
    latest().see(['three']);
    latest().see([], ['three']);
    expect(host.current).toBe('two');
    place([400, 1000, 1800]);
    latest().see(['two']);
    latest().see([], ['two']);
    expect(host.current).toBe('one');
  });

  it('marks the last section at the end of the page, and not at the top of it', async () => {
    const { host } = await page();
    vi.spyOn(window, 'innerHeight', 'get').mockReturnValue(600);
    vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(2000);
    await scrollTo(500);
    expect(host.current).toBe('');
    await scrollTo(1400);
    expect(host.current).toBe('three');
    await scrollTo(100);
    expect(host.current).toBe('');
  });

  it('watches the headings of new items, and stops watching when it leaves the page', async () => {
    const { host } = await page();
    expect(latest().watched.map((one) => one.id)).toEqual(['one', 'two', 'three']);
    const before = latest();
    host.items = [{ id: 'two', label: 'Two' }];
    await send(host, new Event('x'));
    expect([before.disconnected, latest().watched.map((one) => one.id)]).toEqual([true, ['two']]);
    host.remove();
    expect(latest().disconnected).toBe(true);
    vi.spyOn(window, 'scrollY', 'get').mockReturnValue(1400);
    await send(window, new Event('scroll'));
    expect(host.current).toBe('');
  });
});

describe('in-page-navigation without items', () => {
  it('marks no section when the page reaches its end and the list is empty', async () => {
    const { host } = await page();
    host.items = [];
    await send(host, new Event('x'));
    vi.spyOn(window, 'innerHeight', 'get').mockReturnValue(600);
    vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(2000);
    vi.spyOn(window, 'scrollY', 'get').mockReturnValue(1400);
    latest().see([]);
    await send(host, new Event('x'));
    expect(host.current).toBe('');
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['sticky'],
  classes: ['cf-in-page-navigation--sticky', 'cf-in-page-navigation__aside', 'cf-in-page-navigation__content', 'cf-in-page-navigation__layout'],
});
