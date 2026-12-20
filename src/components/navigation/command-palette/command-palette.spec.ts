import { describe, expect, it, vi } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { allInside, click, heard, inside, point, press, send, textsOf } from '../../../../spec-support/user.ts';
import './command-palette.tsx';
import { samples } from './command-palette.samples.ts';

interface PaletteHost extends HTMLElement {
  open: boolean;
  commands: SettingValue[];
  show(): Promise<void>;
  close(): Promise<void>;
}

const COMMANDS = [
  { label: 'New project', value: 'new', group: 'Create', keywords: 'add start' },
  { label: 'Invoices', group: 'Go to', href: '#invoices' },
  { label: 'New invoice', group: 'Create' },
];

// An open palette, and what a person sees and does in it: the commands shown, the one that Enter runs, and typed text.
async function palette(settings: Record<string, SettingValue> = {}) {
  const host = await mountElement<PaletteHost>('cf-command-palette', { commands: COMMANDS, open: true, ...settings }, '');
  const input = inside<HTMLInputElement>(host, '#input');
  const shown = (): string[] => textsOf(host, '[role="option"]');
  const active = (): string | undefined => {
    const id = input.getAttribute('aria-activedescendant');
    return id ? inside(host, `#${id}[aria-selected="true"]`).textContent?.trim() : undefined;
  };
  const type = async (text: string): Promise<void> => {
    input.value = text;
    await send(input, new Event('input', { bubbles: true }));
  };
  const isOpen = (): boolean => inside<HTMLDialogElement>(host, 'dialog').open;
  return { host, input, shown, active, type, isOpen, closes: heard(host, 'cf-close'), chosen: heard(host, 'cf-select') };
}

const hotkey = async (init: KeyboardEventInit): Promise<boolean> => {
  const event = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init });
  document.dispatchEvent(event);
  await rendered();
  return event.defaultPrevented;
};

const locked = (): boolean => document.documentElement.hasAttribute('data-cf-scroll-locked');

describe('command-palette', () => {
  it('renders cf-command-palette with its defaults, closed', async () => {
    const host = await mount('<cf-command-palette></cf-command-palette>');
    expect([inside<HTMLDialogElement>(host, 'dialog').open, inside(host, 'input').getAttribute('aria-label')]).toEqual([false, 'Commands']);
  });

  it('shows every command before anything is typed, by group, with the first one ready', async () => {
    const { host, shown, active } = await palette();
    expect([shown(), active()]).toEqual([['New project', 'New invoice', 'Invoices'], 'New project']);
    expect(allInside(host, '[role="group"]').map((group) => inside(host, `#${group.getAttribute('aria-labelledby')}`).textContent)).toEqual([
      'Create',
      'Go to',
    ]);
  });

  it('finds commands by every typed word, in any order, also by group and by words that are not shown', async () => {
    const { host, shown, active, type, input } = await palette();
    const found: string[][] = [];
    for (const text of ['inv NEW', 'go to', 'start']) {
      await type(text);
      found.push(shown());
    }
    expect(found).toEqual([['New invoice'], ['Invoices'], ['New project']]);
    expect(inside(host, '[role="status"]').textContent).toBe('1 command available');
    await type('zebra');
    expect([shown(), active(), input.getAttribute('aria-expanded')]).toEqual([[], undefined, 'false']);
    expect(inside(host, '[role="status"]').textContent).toBe('No commands found. Try another word.');
    expect((await press(input, 'Enter')).defaultPrevented).toBe(true);
  });

  it('moves through the commands with the arrows, around both ends, and starts again at the first when the list changes', async () => {
    const { host, input, active, type } = await palette();
    const at: (string | undefined)[] = [];
    for (const key of ['ArrowUp', 'ArrowDown', 'ArrowDown']) {
      await press(input, key);
      at.push(active());
    }
    expect(at).toEqual(['Invoices', 'New project', 'New invoice']);
    await type('new');
    expect(active()).toBe('New project');
    await press(input, 'ArrowDown');
    host.commands = [{ label: 'Newest' }, { label: 'New tab' }];
    await rendered();
    expect(active()).toBe('Newest');
  });

  it('chooses nothing with the arrows and Enter when no command is found', async () => {
    const { input, shown, active, type, isOpen, chosen } = await palette();
    await type('zebra');
    await press(input, ['ArrowDown', 'ArrowUp', 'Enter']);
    expect([shown(), active(), isOpen(), chosen]).toEqual([[], undefined, true, []]);
  });

  it('says which command was chosen by Enter or by a click, and closes', async () => {
    const { host, input, isOpen, closes, chosen } = await palette();
    await press(input, 'Enter');
    expect([chosen, closes, isOpen(), host.open]).toEqual([[{ value: 'new' }], [{ reason: 'select' }], false, false]);
    await host.show();
    await rendered();
    await click(inside(host, '#option-1'));
    expect([chosen.at(-1), closes.length, isOpen()]).toEqual([{ value: 'New invoice' }, 2, false]);
  });

  it('leaves Enter to an input method that is still composing a word', async () => {
    const { input, isOpen } = await palette();
    await send(input, new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true, cancelable: true }));
    expect(isOpen()).toBe(true);
  });

  it('goes to the address of a command, unless the page stops it', async () => {
    const { host, input, type } = await palette();
    const goTo = vi.spyOn(window.location, 'assign').mockImplementation(() => undefined);
    const choose = async (): Promise<void> => {
      await host.show();
      await rendered();
      await type('go to');
      await press(input, 'Enter');
    };
    await choose();
    expect(goTo.mock.calls).toEqual([['#invoices']]);
    host.addEventListener('cf-select', (event) => event.preventDefault());
    await choose();
    expect(goTo).toHaveBeenCalledTimes(1);
    goTo.mockRestore();
  });

  it('takes the focus when it opens, gives it back when it closes, and opens the next time with an empty field', async () => {
    const { host, input, type, shown } = await palette({ open: false });
    const opener = document.createElement('button');
    document.body.append(opener);
    opener.focus();
    await host.show();
    await rendered();
    expect(host.shadowRoot?.activeElement).toBe(input);
    await type('start');
    await host.close();
    await rendered();
    expect(document.activeElement).toBe(opener);
    await host.show();
    await rendered();
    expect([input.value, shown().length]).toEqual(['', 3]);
    opener.remove();
  });

  it('closes by Escape, the close button, and a press beside the window, but not by a press in it', async () => {
    const { host, closes, isOpen } = await palette();
    const dialog = inside(host, 'dialog');
    await point(inside(host, '.cf-command-palette__surface'), 'pointerdown');
    expect(isOpen()).toBe(true);
    const ways = [
      () => send(dialog, new Event('cancel', { cancelable: true })),
      () => click(inside(host, '#close')),
      () => point(inside(host, '.cf-command-palette__frame'), 'pointerdown'),
    ];
    for (const way of ways) {
      await host.show();
      await rendered();
      await way();
    }
    expect(closes).toEqual([{ reason: 'escape' }, { reason: 'close-button' }, { reason: 'backdrop' }]);
    await host.show();
    await rendered();
    await host.close();
    await rendered();
    expect([isOpen(), closes[3]]).toEqual([false, { reason: 'method' }]);
    await host.show();
    await rendered();
    await send(dialog, new Event('cancel', { cancelable: true }));
    await host.show();
    await rendered();
    host.open = false;
    await rendered();
    expect(closes.slice(4)).toEqual([{ reason: 'escape' }, { reason: 'method' }]);
  });

  it('keeps the focus in the field when a person presses anything else in the window', async () => {
    const { host, input } = await palette();
    const prevented = async (selector: string): Promise<boolean> => (await point(inside(host, selector), 'mousedown')).defaultPrevented;
    expect([
      await prevented('[role="option"]'),
      await prevented('.cf-global-search__group-label'),
      await prevented('.cf-command-palette__surface'),
    ]).toEqual([true, true, true]);
    expect((await point(input, 'mousedown')).defaultPrevented).toBe(false);
  });

  it('keeps Tab in the window, between the field and the close button', async () => {
    const { host, input } = await palette();
    const focused = () => host.shadowRoot?.activeElement?.id;
    await press(input, 'Tab');
    expect(focused()).toBe('close');
    await press(inside(host, '#close'), 'Tab');
    expect(focused()).toBe('input');
  });

  it('opens and closes by its hotkey with Ctrl or Command, and by nothing else', async () => {
    const { isOpen, host } = await palette({ open: false, hotkey: 'k' });
    const others = [{ key: 'k' }, { key: 'k', ctrlKey: true, shiftKey: true }, { key: 'j', ctrlKey: true }];
    for (const other of others) {
      expect([await hotkey(other), isOpen()]).toEqual([false, false]);
    }
    expect([await hotkey({ key: 'K', metaKey: true }), isOpen()]).toEqual([true, true]);
    expect([await hotkey({ key: 'k', ctrlKey: true }), isOpen()]).toEqual([true, false]);
    host.remove();
    expect(await hotkey({ key: 'k', ctrlKey: true })).toBe(false);
  });

  it('lets the page scroll again when an open palette is taken off the page', async () => {
    const { host } = await palette();
    expect(locked()).toBe(true);
    host.remove();
    expect(locked()).toBe(false);
  });
});

checkContract(import.meta.dirname, samples, {
  // The hotkey shows nothing, and the text for no results shows in the sample without commands.
  settings: ['hotkey', 'noResultsText'],
});
