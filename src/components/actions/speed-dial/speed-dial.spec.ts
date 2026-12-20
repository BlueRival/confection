import { describe, expect, it, vi } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { placeBoxes } from '../../../../spec-support/layout.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { allInside, click, heard, inside, press } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import './speed-dial.tsx';
import { samples } from './speed-dial.samples.ts';

const ITEMS = [
  { label: 'Add a folder', value: 'folder', icon: 'folder' },
  { label: 'Upload a document', icon: 'upload' },
  { label: 'Help', icon: 'info', href: '#help' },
];
const dial = async (settings = {}): Promise<HTMLElement> => mountElement('cf-speed-dial', { label: 'Add', items: ITEMS, ...settings });
const trigger = (host: HTMLElement): HTMLElement => inside(host, '[part="trigger"]');
const focused = (host: HTMLElement): string | null | undefined => host.shadowRoot?.activeElement?.textContent;

describe('speed-dial', () => {
  it('is a button with a name and a tooltip, that says it opens a menu', async () => {
    const button = trigger(await dial());
    expect(['aria-label', 'aria-haspopup', 'aria-expanded'].map((name) => button.getAttribute(name))).toEqual(['Add', 'menu', 'false']);
    expect(Reflect.get(inside(await dial(), 'cf-tooltip'), 'text')).toBe('Add');
  });

  it('opens on a press with the focus on the first action, and closes on the next press', async () => {
    const host = await dial();
    await click(trigger(host));
    expect([trigger(host).getAttribute('aria-expanded'), focused(host)]).toEqual(['true', 'Add a folder']);
    await click(trigger(host));
    expect(trigger(host).getAttribute('aria-expanded')).toBe('false');
  });

  it('shows a close icon and no tooltip while open', async () => {
    const host = await dial();
    const icon = (): string => inside(host, '[part="trigger"] svg').innerHTML;
    const closed = icon();
    await click(trigger(host));
    expect([icon() === closed, Reflect.get(inside(host, 'cf-tooltip'), 'disabled')]).toEqual([false, true]);
  });

  it('goes to the action nearest to the button with the up arrow', async () => {
    const host = await dial();
    await press(trigger(host), 'ArrowUp');
    expect(focused(host)).toBe('Help');
  });

  it('tells the page which action was chosen, closes, and puts the focus back on the button', async () => {
    const host = await dial();
    const chosen = heard(host, 'cf-select');
    await click(trigger(host));
    await click(present(allInside(host, '[part="item"]')[0]));
    expect([chosen, trigger(host).getAttribute('aria-expanded'), host.shadowRoot?.activeElement === trigger(host)]).toEqual([
      [{ value: 'folder' }],
      'false',
      true,
    ]);
  });

  it('is at the end edge from its first drawing, before its place is measured', () => {
    const host = document.createElement('cf-speed-dial');
    const { resolve, promise } = Promise.withResolvers<boolean>();
    const watch = new MutationObserver(() => {
      const drawn = host.shadowRoot?.querySelector('.cf-speed-dial');
      if (!drawn) {
        return;
      }
      watch.disconnect();
      resolve(drawn.classList.contains('cf-dropdown-menu--end'));
    });
    Object.assign(host, { label: 'Add', items: ITEMS, open: true });
    document.body.append(host);
    watch.observe(present(host.shadowRoot), { childList: true, subtree: true });
    return expect(promise).resolves.toBe(true);
  });

  it('lines its actions up with the end edge of the button, above it', async () => {
    const { restore } = placeBoxes({ '.cf-button': [800, 720, 56, 56], '.cf-dropdown-menu__menu': [600, 560, 256, 150] });
    try {
      const classes = inside(await dial({ open: true }), '.cf-speed-dial').classList;
      expect(['above', 'end'].map((side) => classes.contains(`cf-dropdown-menu--${side}`))).toEqual([true, true]);
    } finally {
      restore();
    }
  });

  it('warns once when it has no label', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const host = await dial({ label: '' });
    Reflect.set(host, 'icon', 'edit');
    await rendered();
    expect(warn.mock.calls.map(([text]) => text)).toEqual(['cf-speed-dial needs a label: it is the accessible name of the button.']);
    warn.mockRestore();
  });
});

checkContract(import.meta.dirname, samples);
