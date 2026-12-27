import { afterEach, describe, expect, it, vi } from 'vitest';
import { opensAbove, placeBoxes } from '../../../../spec-support/layout.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import './combo-button.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, leave, point, press, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './combo-button.samples.ts';

describe('combo-button', () => {
  it('renders cf-combo-button with its defaults', async () => {
    const host = await mount('<cf-combo-button></cf-combo-button>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const ITEMS = [
  { label: 'Save as draft', value: 'draft' },
  { label: 'Schedule', disabled: true },
  { label: 'Open docs', value: 'docs', href: '#docs' },
  { label: 'Discard', value: 'discard', warning: true, divider: true },
];

interface ComboHost extends HTMLElement {
  open: boolean;
  items: SettingValue[];
}

// The combo button with its main button, toggle and menu, and the text of the item that has the focus.
async function combo(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: ComboHost; main: HTMLElement; toggle: HTMLElement; list: HTMLElement; focused: () => string | undefined }> {
  const host = await mountElement<ComboHost>('cf-combo-button', { items: ITEMS, ...settings }, 'Save');
  const focused = (): string | undefined => host.shadowRoot?.activeElement?.textContent?.trim();
  return { host, main: inside(host, '[part="main"]'), toggle: inside(host, '[part="toggle"]'), list: inside(host, '[role="menu"]'), focused };
}

afterEach(() => {
  vi.useRealTimers();
});

describe('how a person uses a combo button', () => {
  it('opens from the toggle with the arrow keys and puts the focus on the first or last item, and Escape closes it', async () => {
    const { host, toggle, focused } = await combo();
    expect((await press(toggle, 'ArrowDown')).defaultPrevented).toBe(true);
    expect([host.open, focused()]).toEqual([true, 'Save as draft']);
    await press(toggle, 'Escape');
    expect(host.open).toBe(false);
    await press(toggle, 'ArrowUp');
    expect([host.open, focused()]).toEqual([true, 'Discard']);
  });

  it('closes with Escape from an item and puts the focus on the toggle, and closes with Tab and leaves the focus alone', async () => {
    const { host, toggle, list } = await combo();
    const item = inside(list, '[role="menuitem"]');
    await press(toggle, 'ArrowDown');
    await press(item, 'Escape');
    expect([host.open, host.shadowRoot?.activeElement === toggle]).toEqual([false, true]);
    await press(toggle, 'ArrowDown');
    expect((await press(item, 'Tab')).defaultPrevented).toBe(false);
    expect(host.open).toBe(false);
  });

  it('closes when the focus or a press goes outside, and stays open for the focus and presses inside', async () => {
    const { host, main, toggle, list } = await combo();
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

describe('what a combo button tells the page', () => {
  it('tells the page the value of the chosen item once, closes, puts the focus on the toggle, and sends no click', async () => {
    const { host, toggle, list } = await combo();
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
    const { host, toggle, list } = await combo();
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
    const { host, main } = await combo();
    const clicks = heard(host, 'click');
    await click(main);
    expect(clicks).toHaveLength(1);
    for (const state of ['disabled', 'loading']) {
      const off = await combo({ [state]: true });
      const none = heard(off.host, 'click');
      await click(off.main);
      expect(none).toEqual([]);
    }
  });
});

describe('what a screen reader is told by a combo button', () => {
  it('says whether the menu is open, which list it controls, and what names the toggle and the list', async () => {
    const { host, toggle, list } = await combo({ menuLabel: 'More ways to save' });
    expect([toggle.getAttribute('aria-haspopup'), toggle.getAttribute('aria-expanded'), toggle.getAttribute('aria-label')]).toEqual([
      'menu',
      'false',
      'More ways to save',
    ]);
    expect([toggle.getAttribute('aria-controls'), list.getAttribute('aria-labelledby'), toggle.id]).toEqual([list.id, 'trigger', 'trigger']);
    await click(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    await click(toggle);
    expect([host.open, toggle.getAttribute('aria-expanded')]).toEqual([false, 'false']);
    expect(allInside(host, '[role="separator"]')).toHaveLength(1);
    expect(inside(host, '.cf-dropdown-menu__item--warning').textContent).toBe('Discard');
  });

  it('tells a screen reader that it is busy while loading, and closes an open menu when loading starts', async () => {
    const { host, main, toggle } = await combo({ open: true });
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

describe('what the settings of a combo button change', () => {
  it('cannot open the menu by click or key while disabled or loading, and opens with no items to an empty list', async () => {
    const off = await combo({ disabled: true });
    await click(off.toggle);
    await press(off.toggle, 'ArrowDown');
    expect([off.host.open, off.main.hasAttribute('disabled'), off.toggle.hasAttribute('disabled')]).toEqual([false, true, true]);
    const busy = await combo({ loading: true });
    await press(busy.toggle, 'ArrowUp');
    expect(busy.host.open).toBe(false);
    const { host, toggle, list } = await combo({ items: [] });
    await press(toggle, 'ArrowDown');
    expect([host.open, allInside(host, '[role="menuitem"]')]).toEqual([true, []]);
    await press(list, 'ArrowDown');
    await press(list, 'End');
    expect(host.open).toBe(true);
  });
});

const openMenu = async (): Promise<HTMLElement> => {
  const host = await mount<HTMLElement & { items: { label: string }[] }>('<cf-combo-button open>Save request</cf-combo-button>');
  host.items = [{ label: 'Save as draft' }, { label: 'Save and close' }];
  return host;
};

describe('where the menu of a combo button opens', () => {
  it.each([
    { where: 'near the bottom of the window, with more room above', top: 700, above: true },
    { where: 'below the window, where a person sees neither side', top: 5000, above: false },
  ])('opens $where: above is $above', async ({ top, above }) => {
    expect(await opensAbove(openMenu, top, { surface: 'cf-dropdown-menu__menu', above: 'cf-dropdown-menu--above' })).toBe(above);
  });

  it('moves the focus into the menu only once the menu is on its side, so that the page does not scroll to the place it leaves', async () => {
    const { restore } = placeBoxes({ '.cf-combo-button': [16, 740, 300, 40], '.cf-dropdown-menu__menu': [16, 784, 249, 120] });
    try {
      const { host, toggle, list } = await combo();
      const sides: number[] = [];
      list.addEventListener('focusin', () => {
        sides.push(allInside(host, '.cf-dropdown-menu--above').length);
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
    const { places, restore } = placeBoxes({ '.cf-combo-button': [16, 0, 300, 40], '.cf-dropdown-menu__menu': [16, 44, 249, 120] });
    try {
      const host = await openMenu();
      Reflect.set(host, 'align', 'end');
      await rendered();
      const atEnd = (): boolean => allInside(host, '.cf-dropdown-menu--end').length === 1;
      expect(atEnd()).toBe(true);
      places['.cf-combo-button'] = [16, 0, 195, 40];
      await resized();
      expect(atEnd()).toBe(false);
      places['.cf-combo-button'] = [400, 0, 195, 40];
      await send(window, new Event('resize'));
      expect(atEnd()).toBe(true);
      Reflect.set(host, 'open', false);
      await rendered();
      places['.cf-combo-button'] = [16, 0, 195, 40];
      await resized();
      await send(window, new Event('resize'));
      expect(atEnd()).toBe(true);
    } finally {
      restore();
      vi.unstubAllGlobals();
    }
  });
});

describe('a combo button whose main part opens the menu', () => {
  const EXPORT = {
    menuOnly: true,
    label: 'Export',
    items: [
      { label: 'CSV', value: 'csv' },
      { label: 'PDF', value: 'pdf' },
    ],
  };
  const exporter = async (settings: Record<string, SettingValue> = {}): Promise<{ host: ComboHost; trigger: HTMLElement }> => {
    const host = await mountElement<ComboHost>('cf-combo-button', { ...EXPORT, ...settings });
    return { host, trigger: inside(host, 'button') };
  };

  it('is one button that opens the menu, tells the page only what was chosen, and takes the focus back', async () => {
    const { host, trigger } = await exporter();
    const [chosen, clicks] = [heard(host, 'cf-select'), heard(host, 'click')];
    expect([allInside(host, '[part="toggle"]').length, trigger.textContent, trigger.getAttribute('aria-haspopup')]).toEqual([0, 'Export', 'menu']);
    await click(trigger);
    expect([host.open, trigger.getAttribute('aria-expanded'), chosen]).toEqual([true, 'true', []]);
    await click(present(allInside(host, '[role="menuitem"]')[1]));
    expect([chosen, clicks, host.open, host.shadowRoot?.activeElement === trigger]).toEqual([[{ value: 'pdf' }], [], false, true]);
  });

  it('opens with the arrow keys, and not while it is disabled or loading', async () => {
    const { host, trigger } = await exporter();
    await press(trigger, 'ArrowUp');
    expect([host.open, host.shadowRoot?.activeElement?.textContent]).toEqual([true, 'PDF']);
    for (const state of ['disabled', 'loading']) {
      const off = await exporter({ [state]: true });
      await click(off.trigger);
      await press(off.trigger, 'ArrowDown');
      expect(off.host.open).toBe(false);
    }
  });
});

describe('a combo button that is busy', () => {
  it.each([
    [{}, 'Loading'],
    [{ loadingLabel: 'Preparing the file' }, 'Preparing the file'],
  ])('says so on the button, and aloud when the work starts: %o', async (settings, text) => {
    const { host, main } = await combo(settings);
    const told: string[] = [];
    document.body.append(
      Object.assign(document.createElement('cf-live-region-announcer'), { announce: (message: string) => Promise.resolve(void told.push(message)) }),
    );
    Reflect.set(host, 'loading', true);
    await rendered();
    Reflect.set(host, 'size', 'lg');
    await rendered();
    expect([main.textContent, told]).toEqual([text, [text]]);
    document.querySelector('cf-live-region-announcer')?.remove();
  });
});

checkContract(import.meta.dirname, samples, { parts: ['heading', 'shortcut', 'mark'] });
