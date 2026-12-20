import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './tabs-panel.tsx';
import './tabs.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountSample } from '../../../../spec-support/mount-sample.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';
import { allInside, click, heard, inside, press, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './tabs.samples.ts';

const panel = (label: string, settings = ''): string => `<cf-tabs-panel label="${label}"${settings}>Text of ${label}</cf-tabs-panel>`;
const sampleOf = (panels: string[], settings: Record<string, SampleValue> = {}): Sample => ({
  name: 'tabs',
  tag: 'cf-tabs',
  settings,
  html: panels.join(''),
});

interface TabsHost extends HTMLElement {
  selected: number;
}

// Tabs One, Two (disabled), Three, Four.
const four = (settings: Record<string, SampleValue> = {}): Promise<TabsHost> =>
  mountSample(sampleOf([panel('One'), panel('Two', ' disabled'), panel('Three'), panel('Four')], settings)) as Promise<TabsHost>;
const tabsOf = (host: HTMLElement): HTMLElement[] => allInside(host, '[role="tab"]');
const shownPanels = (host: HTMLElement): string[] =>
  [...host.children].filter((one) => !(one as HTMLElement).hidden).map((one) => one.getAttribute('label') ?? '');

describe('tabs', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders cf-tabs with its defaults', async () => {
    const host = await mount('<cf-tabs></cf-tabs>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('moves with the arrow keys, Home and End, skips a disabled tab, and focuses the tab it reaches', async () => {
    const host = await four();
    const steps: number[] = [];
    for (const key of ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowLeft', 'End', 'Home']) {
      await press(present(tabsOf(host)[host.selected]), key);
      steps.push(host.selected);
    }
    expect(steps).toEqual([2, 3, 0, 2, 0, 3, 0]);
    expect(host.shadowRoot?.activeElement).toBe(tabsOf(host)[0]);
  });

  it('moves the other way with the arrow keys on a page that reads from right to left, and leaves other keys to the page', async () => {
    const host = await four();
    host.style.direction = 'rtl';
    const steps: number[] = [];
    for (const key of ['ArrowLeft', 'ArrowLeft', 'ArrowRight']) {
      await press(present(tabsOf(host)[host.selected]), key);
      steps.push(host.selected);
    }
    const down = await press(present(tabsOf(host)[host.selected]), 'ArrowDown');
    expect([steps, host.selected, down.defaultPrevented]).toEqual([[2, 3, 2], 2, false]);
  });

  it('tells the page once for each change of tab, with the new index', async () => {
    const host = await four();
    const changes = heard(host, 'cf-tab-change');
    const tabs = tabsOf(host);
    await click(present(tabs[2]));
    await click(present(tabs[2]));
    await click(present(tabs[1]));
    await press(present(tabsOf(host)[2]), 'End');
    expect(changes).toEqual([{ index: 2 }, { index: 3 }]);
    expect(host.selected).toBe(3);
  });

  it('shows only the panel of the selected tab, and tells a screen reader which tab is selected', async () => {
    const host = await four();
    expect(shownPanels(host)).toEqual(['One']);
    await click(present(tabsOf(host)[3]));
    expect(shownPanels(host)).toEqual(['Four']);
    expect(tabsOf(host).map((tab) => [tab.getAttribute('aria-selected'), tab.getAttribute('tabindex'), tab.getAttribute('aria-disabled')])).toEqual([
      ['false', '-1', null],
      ['false', '-1', 'true'],
      ['false', '-1', null],
      ['true', '0', null],
    ]);
    expect(host.children[3]?.getAttribute('role')).toBe('tabpanel');
    expect(host.children[3]?.getAttribute('aria-label')).toBe('Four');
  });

  it('starts on the first enabled tab when the selected one is disabled or missing', async () => {
    const disabledFirst = (await mountSample(sampleOf([panel('One', ' disabled'), panel('Two')], { selected: 0 }))) as TabsHost;
    expect([disabledFirst.selected, shownPanels(disabledFirst)]).toEqual([1, ['Two']]);
    const missing = (await mountSample(sampleOf([panel('One'), panel('Two')], { selected: 5 }))) as TabsHost;
    expect([missing.selected, shownPanels(missing)]).toEqual([0, ['One']]);
  });

  it('stays as it is for every key when no tab can be chosen', async () => {
    const host = (await mountSample(sampleOf([panel('One', ' disabled'), panel('Two', ' disabled')]))) as TabsHost;
    const changes = heard(host, 'change');
    for (const key of ['ArrowRight', 'ArrowLeft', 'Home', 'End']) {
      await press(present(tabsOf(host)[0]), key);
    }
    expect([host.selected, changes]).toEqual([0, []]);
  });

  it('takes the name of a panel from its label, also when the label is removed, and keeps a tabindex that the page set', async () => {
    const host = await mountSample(sampleOf([panel('One'), panel('Two', ' tabindex="-1"')]));
    const [one, two] = [...host.children];
    expect([present(one).getAttribute('aria-label'), present(one).getAttribute('tabindex'), present(two).getAttribute('tabindex')]).toEqual([
      'One',
      '0',
      '-1',
    ]);
    Reflect.set(present(one), 'label', '');
    await send(host, new Event('x'));
    expect(present(one).hasAttribute('aria-label')).toBe(false);
  });

  it('redraws a tab when its panel changes its count, state or label', async () => {
    const host = await four({ label: 'Sections' });
    const [one, two] = [present(host.children[0]), present(host.children[1])];
    one.setAttribute('badge', '7');
    await click(host);
    expect(textsOf(host, '[role="tab"]')).toEqual(['One7', 'Two', 'Three', 'Four']);
    two.removeAttribute('disabled');
    await click(host);
    expect(tabsOf(host).map((tab) => tab.getAttribute('aria-disabled'))).toEqual([null, null, null, null]);
    one.setAttribute('label', 'Uno');
    await click(host);
    expect(textsOf(host, '[role="tab"]')[0]).toBe('Uno7');
    expect([one.getAttribute('aria-label'), inside(host, '[role="tablist"]').getAttribute('aria-label')]).toEqual(['Uno', 'Sections']);
  });

  it('moves up and down in a column of tabs, and leaves the side arrows to the page', async () => {
    const host = await four({ orientation: 'vertical' });
    const steps: number[] = [];
    for (const key of ['ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowUp', 'ArrowRight']) {
      await press(present(tabsOf(host)[host.selected]), key);
      steps.push(host.selected);
    }
    expect([steps, inside(host, '[role="tablist"]').getAttribute('aria-orientation')]).toEqual([[2, 3, 0, 3, 3], 'vertical']);
  });

  it('draws the icon of a panel on its tab, and redraws it when it changes', async () => {
    const host = await mountSample(sampleOf([panel('One', ' icon-start="lock"'), panel('Two')]));
    const icons = (): (string | undefined)[] => tabsOf(host).map((tab) => tab.querySelector('.cf-tabs__icon')?.innerHTML);
    const [lock, none] = icons();
    Reflect.set(present(host.children[0]), 'iconStart', 'bell');
    await click(host);
    expect([none, (lock ?? '').length > 0, icons()[0] !== lock]).toEqual([undefined, true, true]);
  });

  it('keeps the focus on the tab that a key reaches when it is already the selected one', async () => {
    const host = await four();
    await press(present(tabsOf(host)[0]), 'End');
    await press(present(tabsOf(host)[3]), 'End');
    expect([host.selected, host.shadowRoot?.activeElement]).toEqual([3, tabsOf(host)[3]]);
  });

  it('points each tab at its panel for assistive technology when the browser supports it', async () => {
    const controls = new WeakMap<Element, Element[]>();
    Object.defineProperty(Element.prototype, 'ariaControlsElements', {
      configurable: true,
      get(this: Element) {
        return controls.get(this);
      },
      set(this: Element, value: Element[]) {
        controls.set(this, value);
      },
    });
    try {
      const host = await four();
      expect(tabsOf(host).map((tab) => controls.get(tab))).toEqual([...host.children].map((one) => [one]));
    } finally {
      Reflect.deleteProperty(Element.prototype, 'ariaControlsElements');
    }
  });

  it('gives the look of the tabs to its panels, and shows no tab when it has no panels', async () => {
    const host = await four({ variant: 'contained' });
    expect([...host.children].map((one) => one.getAttribute('variant'))).toEqual(['contained', 'contained', 'contained', 'contained']);
    const empty = (await mountSample(sampleOf([]))) as TabsHost;
    expect(tabsOf(empty)).toHaveLength(0);
  });

  it('fades the end of the row where tabs are out of sight, as the row is resized and scrolled', async () => {
    const resized = mockResizes();
    const host = await four();
    const list = inside(host, '.cf-tabs__list');
    const faded = (): string[] => [...list.classList].filter((name) => name.includes('fade'));
    const size = { scrollWidth: 300, clientWidth: 300, scrollLeft: 0 };
    for (const name of ['scrollWidth', 'clientWidth', 'scrollLeft'] as const) {
      Object.defineProperty(list, name, { get: () => size[name] });
    }
    await resized();
    expect(faded()).toEqual([]);
    size.clientWidth = 200;
    await resized();
    expect(faded()).toEqual(['cf-tabs__list--fade-end']);
    size.scrollLeft = 50;
    await send(list, new Event('scroll'));
    expect(faded().toSorted()).toEqual(['cf-tabs__list--fade-end', 'cf-tabs__list--fade-start']);
    size.scrollLeft = 100;
    await send(list, new Event('scroll'));
    expect(faded()).toEqual(['cf-tabs__list--fade-start']);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-tabs__list--fade-end', 'cf-tabs__list--fade-start', 'cf-tabs__panel', 'cf-tabs__panel--contained'],
});
