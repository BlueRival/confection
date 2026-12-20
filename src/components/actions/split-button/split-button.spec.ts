import { afterEach, describe, expect, it, vi } from 'vitest';
import { opensAbove, placeBoxes } from '../../../../spec-support/layout.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import './split-button.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, leave, point, press, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './split-button.samples.ts';

describe('split-button', () => {
  it('renders cf-split-button with its defaults', async () => {
    const host = await mount('<cf-split-button></cf-split-button>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const ITEMS = [
  { label: 'Save as draft', value: 'draft' },
  { label: 'Schedule', disabled: true },
  { label: 'Open docs', value: 'docs', href: '#docs' },
  { label: 'Discard', value: 'discard', warning: true, divider: true },
];

interface SplitHost extends HTMLElement {
  open: boolean;
  items: SettingValue[];
}

// The split button with its main button, toggle and menu, and the text of the item that has the focus.
async function split(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: SplitHost; main: HTMLElement; toggle: HTMLElement; list: HTMLElement; focused: () => string | undefined }> {
  const host = await mountElement<SplitHost>('cf-split-button', { items: ITEMS, ...settings }, 'Save');
  const focused = (): string | undefined => host.shadowRoot?.activeElement?.textContent?.trim();
  return { host, main: inside(host, '[part="main"]'), toggle: inside(host, '[part="toggle"]'), list: inside(host, '[role="menu"]'), focused };
}

afterEach(() => {
  vi.useRealTimers();
});

describe('how a person uses a split button', () => {
  it('opens from the toggle with the arrow keys and puts the focus on the first or last item, and Escape closes it', async () => {
    const { host, toggle, focused } = await split();
    expect((await press(toggle, 'ArrowDown')).defaultPrevented).toBe(true);
    expect([host.open, focused()]).toEqual([true, 'Save as draft']);
    await press(toggle, 'Escape');
    expect(host.open).toBe(false);
    await press(toggle, 'ArrowUp');
    expect([host.open, focused()]).toEqual([true, 'Discard']);
  });

  it('moves the focus through the items by key, wraps at both ends, and goes to the first and last', async () => {
    const { toggle, list, focused } = await split();
    await press(toggle, 'ArrowDown');
    const steps: Array<string | undefined> = [];
    for (const key of ['ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowUp', 'End', 'Home']) {
      await press(inside(list, '[role="menuitem"]'), key);
      steps.push(focused());
    }
    expect(steps).toEqual(['Schedule', 'Open docs', 'Discard', 'Save as draft', 'Discard', 'Discard', 'Save as draft']);
  });

  it('goes to the item that the typed letters start, and forgets the letters after half a second', async () => {
    const { toggle, list, focused } = await split();
    await press(toggle, 'ArrowDown');
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const item = inside(list, '[role="menuitem"]');
    await press(item, 'd');
    expect(focused()).toBe('Discard');
    await press(item, 'i');
    expect(focused()).toBe('Discard');
    vi.advanceTimersByTime(600);
    await press(item, 'o');
    expect(focused()).toBe('Open docs');
    await press(item, 'z');
    expect(focused()).toBe('Open docs');
  });

  it('leaves a key that it has no use for to the browser, and keeps the menu open with the focus where it was', async () => {
    const { host, toggle, list, focused } = await split();
    await press(toggle, 'ArrowDown');
    const item = inside(list, '[role="menuitem"]');
    const function2 = await press(item, 'F2');
    const copy = await press(item, 'c', { ctrlKey: true });
    expect([function2.defaultPrevented, copy.defaultPrevented, host.open, focused()]).toEqual([false, false, true, 'Save as draft']);
  });

  it('closes with Escape from an item and puts the focus on the toggle, and closes with Tab and leaves the focus alone', async () => {
    const { host, toggle, list } = await split();
    const item = inside(list, '[role="menuitem"]');
    await press(toggle, 'ArrowDown');
    await press(item, 'Escape');
    expect([host.open, host.shadowRoot?.activeElement === toggle]).toEqual([false, true]);
    await press(toggle, 'ArrowDown');
    expect((await press(item, 'Tab')).defaultPrevented).toBe(false);
    expect(host.open).toBe(false);
  });

  it('closes when the focus or a press goes outside, and stays open for the focus and presses inside', async () => {
    const { host, main, toggle, list } = await split();
    const item = inside(list, '[role="menuitem"]');
    await click(toggle);
    await leave(item, main);
    expect(host.open).toBe(true);
    await point(inside(host, '[part="menu"]'), 'pointerdown');
    expect(host.open).toBe(true);
    await leave(item, document.body);
    expect(host.open).toBe(false);
    await click(toggle);
    await point(document.body, 'pointerdown');
    expect(host.open).toBe(false);
  });
});

describe('what a split button tells the page', () => {
  it('tells the page the value of the chosen item once, closes, puts the focus on the toggle, and sends no click', async () => {
    const { host, toggle, list } = await split();
    const [chosen, clicks] = [heard(host, 'cf-select'), heard(host, 'click')];
    await click(toggle);
    await click(present(allInside(list, '[role="menuitem"]')[0]));
    expect([chosen, clicks, host.open, host.shadowRoot?.activeElement === toggle]).toEqual([[{ value: 'draft' }], [], false, true]);
    host.items = [{ label: 'Archive' }];
    await click(toggle);
    await click(inside(list, '[role="menuitem"]'));
    expect(chosen).toEqual([{ value: 'draft' }, { value: 'Archive' }]);
  });

  it('says nothing and stays open for a disabled item, and a link item is a link that a space follows', async () => {
    const { host, toggle, list } = await split();
    const chosen = heard(host, 'cf-select');
    await click(toggle);
    const disabled = present(allInside(list, '[role="menuitem"]')[1]);
    expect(disabled.getAttribute('aria-disabled')).toBe('true');
    expect((await click(disabled)).defaultPrevented).toBe(true);
    expect([chosen, host.open]).toEqual([[], true]);
    const link = inside(list, 'a[role="menuitem"]');
    const clicks = heard(link, 'click');
    await press(link, ' ');
    expect([link.getAttribute('href'), clicks.length, chosen, host.open]).toEqual(['#docs', 1, [{ value: 'docs' }], false]);
  });

  it('sends the click of the main button to the page, and not while it is disabled or loading', async () => {
    const { host, main } = await split();
    const clicks = heard(host, 'click');
    await click(main);
    expect(clicks).toHaveLength(1);
    for (const state of ['disabled', 'loading']) {
      const off = await split({ [state]: true });
      const none = heard(off.host, 'click');
      await click(off.main);
      expect(none).toEqual([]);
    }
  });
});

describe('what a screen reader is told by a split button', () => {
  it('says whether the menu is open, which list it controls, and what names the toggle and the list', async () => {
    const { host, toggle, list } = await split({ menuLabel: 'More ways to save' });
    expect([toggle.getAttribute('aria-haspopup'), toggle.getAttribute('aria-expanded'), toggle.getAttribute('aria-label')]).toEqual([
      'menu',
      'false',
      'More ways to save',
    ]);
    expect([toggle.getAttribute('aria-controls'), list.getAttribute('aria-labelledby'), toggle.id]).toEqual([list.id, 'toggle', 'toggle']);
    await click(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    await click(toggle);
    expect([host.open, toggle.getAttribute('aria-expanded')]).toEqual([false, 'false']);
    expect(allInside(host, '[role="separator"]')).toHaveLength(1);
    expect(inside(host, '.cf-split-button__item--warning').textContent).toBe('Discard');
  });

  it('tells a screen reader that it is busy while loading, and closes an open menu when loading starts', async () => {
    const { host, main, toggle } = await split({ open: true });
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    Reflect.set(host, 'loading', true);
    await click(main);
    expect([host.open, main.getAttribute('aria-busy'), main.getAttribute('aria-disabled'), toggle.hasAttribute('disabled')]).toEqual([
      false,
      'true',
      'true',
      true,
    ]);
    expect(textsOf(host, '[part="main"]')).toEqual(['Loading']);
  });
});

describe('what the settings of a split button change', () => {
  it('cannot open the menu by click or key while disabled or loading, and opens with no items to an empty list', async () => {
    const off = await split({ disabled: true });
    await click(off.toggle);
    await press(off.toggle, 'ArrowDown');
    expect([off.host.open, off.main.hasAttribute('disabled'), off.toggle.hasAttribute('disabled')]).toEqual([false, true, true]);
    const busy = await split({ loading: true });
    await press(busy.toggle, 'ArrowUp');
    expect(busy.host.open).toBe(false);
    const { host, toggle, list } = await split({ items: [] });
    await press(toggle, 'ArrowDown');
    expect([host.open, allInside(host, '[role="menuitem"]')]).toEqual([true, []]);
    await press(list, 'ArrowDown');
    await press(list, 'End');
    expect(host.open).toBe(true);
  });
});

const openMenu = async (): Promise<HTMLElement> => {
  const host = await mount<HTMLElement & { items: { label: string }[] }>('<cf-split-button open>Save request</cf-split-button>');
  host.items = [{ label: 'Save as draft' }, { label: 'Save and close' }];
  return host;
};

describe('where the menu of a split button opens', () => {
  it.each([
    { where: 'near the bottom of the window, with more room above', top: 700, above: true },
    { where: 'below the window, where a person sees neither side', top: 5000, above: false },
  ])('opens $where: above is $above', async ({ top, above }) => {
    expect(await opensAbove(openMenu, top, { surface: 'cf-split-button__menu', above: 'cf-split-button--above' })).toBe(above);
  });

  it('moves the focus into the menu only once the menu is on its side, so that the page does not scroll to the place it leaves', async () => {
    const { restore } = placeBoxes({ '.cf-split-button': [16, 740, 300, 40], '.cf-split-button__menu': [16, 784, 249, 120] });
    try {
      const { host, toggle, list } = await split();
      const sides: number[] = [];
      list.addEventListener('focusin', () => {
        sides.push(allInside(host, '.cf-split-button--above').length);
      });
      await click(toggle);
      await rendered();
      expect(sides).toEqual([1]);
    } finally {
      restore();
    }
  });

  it('lines the open menu up again when its size, the size of its button or the window changes, and not after it closes', async () => {
    const resized = mockResizes();
    const { places, restore } = placeBoxes({ '.cf-split-button': [16, 0, 300, 40], '.cf-split-button__menu': [16, 44, 249, 120] });
    try {
      const host = await openMenu();
      Reflect.set(host, 'align', 'end');
      await rendered();
      const atEnd = (): boolean => allInside(host, '.cf-split-button--end').length === 1;
      expect(atEnd()).toBe(true);
      places['.cf-split-button'] = [16, 0, 195, 40];
      await resized();
      expect(atEnd()).toBe(false);
      places['.cf-split-button'] = [400, 0, 195, 40];
      await send(window, new Event('resize'));
      expect(atEnd()).toBe(true);
      Reflect.set(host, 'open', false);
      await rendered();
      places['.cf-split-button'] = [16, 0, 195, 40];
      await resized();
      await send(window, new Event('resize'));
      expect(atEnd()).toBe(true);
    } finally {
      restore();
      vi.unstubAllGlobals();
    }
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-split-button--above', 'cf-split-button--end'],
});
