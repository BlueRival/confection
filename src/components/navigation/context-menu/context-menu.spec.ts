import { afterEach, describe, expect, it, vi } from 'vitest';
import { layOut } from '../../../../spec-support/layout.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mount } from '../../../../spec-support/mount.ts';
import './context-menu.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, point, press, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './context-menu.samples.ts';

describe('context-menu', () => {
  it('renders cf-context-menu with its defaults', async () => {
    const host = await mount('<cf-context-menu></cf-context-menu>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const ITEMS = [
  { label: 'Open', value: 'open' },
  { label: 'Archive', value: 'archive', disabled: true },
  { label: 'Copy link' },
  { label: 'Delete', value: 'delete', warning: true, divider: true },
];

interface ContextHost extends HTMLElement {
  open: boolean;
}

// An element of the page that the menu surrounds.
const light = (host: HTMLElement, selector: string): HTMLElement => {
  const found = host.querySelector<HTMLElement>(selector);
  if (found === null) {
    throw new Error(`The menu surrounds no ${selector}`);
  }
  return found;
};

// A menu around two rows, the row that a person acts on, and the text of the item that has the focus.
async function rows(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: ContextHost; row: HTMLElement; plain: HTMLElement; list: HTMLElement; focused: () => string | undefined }> {
  const html = '<button data-context="file-1">File 1</button><p>Plain text</p><input type="text">';
  const host = await mountElement<ContextHost>('cf-context-menu', { items: ITEMS, label: 'File actions', ...settings }, html);
  const focused = (): string | undefined => host.shadowRoot?.activeElement?.textContent?.trim();
  return { host, row: light(host, 'button'), plain: light(host, 'p'), list: inside(host, '[role="menu"]'), focused };
}

// The DOM here does not carry an event from a slotted element up to the shadow tree, as a browser does. The event goes to the box of the menu, and says that
// the slotted element is where it came from.
const fromRow = <Sent extends Event>(event: Sent, row: HTMLElement): Sent => {
  Object.defineProperty(event, 'target', { get: () => row });
  Object.defineProperty(event, 'composedPath', { value: () => [row] });
  return event;
};
const box = (host: HTMLElement): HTMLElement => inside(host, '.cf-context-menu');
const PERSON = { bubbles: true, cancelable: true, composed: true };
const rightClick = (host: HTMLElement, target: HTMLElement, at = { clientX: 40, clientY: 60 }): Promise<MouseEvent> =>
  send(box(host), fromRow(new MouseEvent('contextmenu', { ...PERSON, ...at }), target));
const pressOnRow = (host: HTMLElement, target: HTMLElement, key: string, more: KeyboardEventInit = {}): Promise<KeyboardEvent> =>
  send(box(host), fromRow(new KeyboardEvent('keydown', { ...PERSON, key, ...more }), target));

afterEach(() => {
  vi.useRealTimers();
});

describe('how a person opens a context menu', () => {
  it('opens by right click at the pointer, tells the page the context first, and puts the focus on the first item', async () => {
    const { host, row, list, focused } = await rows();
    const opening = heard(host, 'cf-context-open');
    const event = await rightClick(host, row);
    expect([event.defaultPrevented, host.open, opening, focused()]).toEqual([true, true, [{ context: 'file-1' }], 'Open']);
    expect([list.style.getPropertyValue('--_x'), list.style.getPropertyValue('--_y')]).toEqual(['40px', '60px']);
  });

  it('moves left and up when it would run past the edge of the window', async () => {
    const restore = layOut(0, 'cf-context-menu__menu');
    try {
      const { host, row, list } = await rows();
      Object.defineProperty(list, 'offsetWidth', { value: 200 });
      await rightClick(host, row, { clientX: 1200, clientY: 700 });
      expect([list.style.getPropertyValue('--_x'), list.style.getPropertyValue('--_y')]).toEqual(['984px', '400px']);
    } finally {
      restore();
    }
  });

  it('opens by Shift+F10 and the Menu key from the focused row, and not by F10 alone', async () => {
    const { host, row, focused } = await rows();
    expect((await pressOnRow(host, row, 'F10')).defaultPrevented).toBe(false);
    expect(host.open).toBe(false);
    expect((await pressOnRow(host, row, 'F10', { shiftKey: true })).defaultPrevented).toBe(true);
    expect([host.open, focused()]).toEqual([true, 'Open']);
    await press(inside(host, '[role="menuitem"]'), 'Escape');
    await pressOnRow(host, row, 'ContextMenu');
    expect(host.open).toBe(true);
  });

  it('stays closed when the page cancels cf-context-open, and leaves the browser menu for a selection and for a text field', async () => {
    const { host, row, plain } = await rows();
    host.addEventListener('cf-context-open', (event) => event.preventDefault(), { once: true });
    await rightClick(host, row);
    expect(host.open).toBe(false);
    const field = light(host, 'input');
    expect((await rightClick(host, field)).defaultPrevented).toBe(false);
    const selected = vi.spyOn(window, 'getSelection').mockReturnValue({ toString: () => 'some text' } as Selection);
    try {
      expect((await rightClick(host, plain)).defaultPrevented).toBe(false);
    } finally {
      selected.mockRestore();
    }
    expect(host.open).toBe(false);
    const context = heard(host, 'cf-context-open');
    await rightClick(host, plain);
    expect([host.open, context]).toEqual([true, [{ context: '' }]]);
  });
});

describe('how a person uses an open context menu', () => {
  it('moves the focus by key, wraps at both ends, goes to the first and last, and to the typed letters', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { host, row, focused } = await rows();
    await rightClick(host, row);
    const item = (): HTMLElement => inside(host, '[role="menuitem"]');
    const steps: Array<string | undefined> = [];
    for (const key of ['ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowUp', 'End', 'Home', 'c', 'o', 'z']) {
      await press(item(), key);
      steps.push(focused());
    }
    expect(steps).toEqual(['Archive', 'Copy link', 'Delete', 'Open', 'Delete', 'Delete', 'Open', 'Copy link', 'Copy link', 'Copy link']);
    vi.advanceTimersByTime(600);
    await press(item(), 'd');
    expect(focused()).toBe('Delete');
  });

  it('tells the page the value and the context of the chosen item once, closes, and puts the focus back on the row', async () => {
    const { host, row, list } = await rows();
    const chosen = heard(host, 'cf-select');
    await rightClick(host, row);
    await click(present(allInside(list, '[role="menuitem"]')[2]));
    expect([chosen, host.open, host.shadowRoot?.activeElement === null, document.activeElement === row]).toEqual([
      [{ value: 'Copy link', context: 'file-1' }],
      false,
      true,
      true,
    ]);
    await rightClick(host, row);
    const disabled = present(allInside(list, '[role="menuitem"]')[1]);
    expect(disabled.getAttribute('aria-disabled')).toBe('true');
    await click(disabled);
    expect([chosen.length, host.open]).toEqual([1, true]);
  });

  it('closes with Escape and returns the focus to the row, closes with Tab, and closes on a press outside, a scroll, and a resize', async () => {
    const { host, row, list } = await rows();
    const item = (): HTMLElement => inside(host, '[role="menuitem"]');
    await rightClick(host, row);
    await press(item(), 'Escape');
    expect([host.open, document.activeElement === row]).toEqual([false, true]);
    await rightClick(host, row);
    expect((await press(item(), 'Tab')).defaultPrevented).toBe(false);
    expect(host.open).toBe(false);
    await rightClick(host, row);
    await point(list, 'pointerdown');
    expect(host.open).toBe(true);
    await point(document.body, 'pointerdown');
    expect(host.open).toBe(false);
    for (const [target, name] of [
      [document, 'scroll'],
      [window, 'resize'],
    ] as const) {
      await rightClick(host, row);
      await send(target, new Event(name));
      expect([name, host.open]).toEqual([name, false]);
    }
  });
});

describe('what a context menu tells a screen reader and what its settings change', () => {
  it('names the menu by its label, marks a disabled and a warning item, and draws a divider', async () => {
    const { host, list } = await rows();
    expect([list.getAttribute('aria-label'), textsOf(host, '[role="menuitem"]')]).toEqual([
      'File actions',
      ['Open', 'Archive', 'Copy link', 'Delete'],
    ]);
    expect(allInside(host, '[role="separator"]')).toHaveLength(1);
    expect(inside(host, '.cf-dropdown-menu__item--warning').textContent).toBe('Delete');
    expect(host.hasAttribute('open')).toBe(false);
    await rightClick(host, light(host, 'button'));
    expect(host.hasAttribute('open')).toBe(true);
  });

  it('opens with no items to an empty list, and keys in it do nothing', async () => {
    const { host, row, list } = await rows({ items: undefined });
    await rightClick(host, row);
    expect([host.open, allInside(host, '[role="menuitem"]')]).toEqual([true, []]);
    await press(list, 'ArrowDown');
    await press(list, 'End');
    expect(host.open).toBe(true);
  });
});

describe('the checked items of a context menu', () => {
  it('checks an item, says so with the context, and stays open', async () => {
    const { host, row } = await rows({ items: [{ label: 'Pinned', value: 'pinned', type: 'checkbox' }] });
    const chosen = heard(host, 'cf-select');
    await rightClick(host, row);
    await click(inside(host, '[role="menuitemcheckbox"]'));
    expect([chosen, host.open, textsOf(host, '[aria-checked="true"]')]).toEqual([
      [{ value: 'pinned', checked: true, context: 'file-1' }],
      true,
      ['Pinned'],
    ]);
  });
});

describe('the submenu of a context menu', () => {
  it('opens with Right, and says what a person chose in it with the context', async () => {
    const { host, row, list, focused } = await rows({ items: [{ label: 'Export as', items: [{ label: 'PDF', value: 'pdf' }] }] });
    const chosen = heard(host, 'cf-select');
    await rightClick(host, row);
    await press(list, 'ArrowRight');
    expect(focused()).toBe('PDF');
    await click(inside(host, '#item-0-0'));
    expect([chosen, host.open]).toEqual([[{ value: 'pdf', context: 'file-1' }], false]);
  });
});

checkContract(import.meta.dirname, samples);
