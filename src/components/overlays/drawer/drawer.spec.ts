import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import './drawer.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, point, press, send, sendThroughSlot } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './drawer.samples.ts';

interface DrawerHost extends HTMLElement {
  open: boolean;
  show(): Promise<void>;
  close(reason?: string): Promise<void>;
}

const BODY = '<input id="name" /><button slot="footer">Save</button>';

// A drawer with a field in its body, the closes it has told the page about, and its native dialog.
async function drawer(settings: Record<string, SettingValue> = {}): Promise<{ host: DrawerHost; closes: SettingValue[]; dialog: HTMLDialogElement }> {
  const host = await mountElement<DrawerHost>('cf-drawer', { heading: 'Filters', ...settings }, BODY);
  return { host, closes: heard(host, 'cf-close'), dialog: inside<HTMLDialogElement>(host, 'dialog') };
}

const locked = (): boolean => document.documentElement.hasAttribute('data-cf-scroll-locked');

describe('drawer', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('renders cf-drawer with its defaults', async () => {
    const host = await mount('<cf-drawer></cf-drawer>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('opens with show, tells the page once, moves the focus into the body, and gives the focus back when it closes', async () => {
    const { host, closes, dialog } = await drawer();
    const opener = document.createElement('button');
    document.body.append(opener);
    opener.focus();
    const opens = heard(host, 'cf-open');
    await host.show();
    await vi.waitFor(() => expect(opens).toHaveLength(1));
    expect([dialog.open, host.hasAttribute('open'), host.querySelector('#name') === document.activeElement]).toEqual([true, true, true]);
    await host.close();
    await vi.waitFor(() => expect(closes).toHaveLength(1));
    expect([dialog.open, host.open, document.activeElement === opener]).toEqual([false, false, true]);
  });

  it('closes with Escape, the close button, and a click on the backdrop, and says which one it was', async () => {
    const { host, closes, dialog } = await drawer({ open: true });
    const reasons = async <Settled>(act: () => Promise<Settled>): Promise<void> => {
      await host.show();
      await vi.waitFor(() => expect(dialog.open).toBe(true));
      await act();
      await vi.waitFor(() => expect(dialog.open).toBe(false));
    };
    await reasons(() => Promise.resolve(dialog.dispatchEvent(new Event('cancel', { cancelable: true }))));
    await reasons(() => click(inside(host, '.cf-drawer__close')));
    const frame = inside(host, '.cf-drawer__frame');
    await reasons(async () => {
      await point(frame, 'pointerdown');
      await click(frame);
    });
    expect(closes).toEqual([{ reason: 'escape' }, { reason: 'close-button' }, { reason: 'backdrop' }]);
  });

  it('stays open on a backdrop click when it is persistent, and when the press began inside the panel', async () => {
    const { host, closes, dialog } = await drawer({ open: true, persistent: true });
    const frame = inside(host, '.cf-drawer__frame');
    await point(frame, 'pointerdown');
    await click(frame);
    host.toggleAttribute('persistent', false);
    Reflect.set(host, 'persistent', false);
    await point(inside(host, '.cf-drawer__surface'), 'pointerdown');
    await click(frame);
    expect([dialog.open, closes]).toEqual([true, []]);
  });

  it('keeps the focus inside: Shift+Tab wraps from the close button to the last action, Tab from the last action to the close button', async () => {
    const { host, dialog } = await drawer({ open: true });
    await vi.waitFor(() => expect(dialog.open).toBe(true));
    const close = inside(host, '.cf-drawer__close');
    expect((await press(close, 'Tab')).defaultPrevented).toBe(false);
    // Content of the page that uses Tab itself keeps it.
    const used = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    used.preventDefault();
    const before = document.activeElement;
    await send(close, used);
    expect(document.activeElement).toBe(before);
    const shiftTab = await press(close, 'Tab', { shiftKey: true });
    expect([shiftTab.defaultPrevented, document.activeElement]).toEqual([true, host.querySelector('button')]);
    const tab = await sendThroughSlot(present(host.querySelector('button')), dialog, new KeyboardEvent('keydown', { key: 'Tab', cancelable: true }));
    expect([tab.defaultPrevented, host.shadowRoot?.activeElement === close]).toEqual([true, true]);
  });

  it('lets a person scroll a long body with the keyboard: the body takes the focus and has the name of the heading', async () => {
    const resize = mockResizes();
    const { host, dialog } = await drawer({ open: true });
    await vi.waitFor(() => expect(dialog.open).toBe(true));
    const body = inside(host, '[part="body"]');
    const said = (): Array<string | null> => ['tabindex', 'role', 'aria-labelledby'].map((name) => body.getAttribute(name));
    expect(said()).toEqual([null, null, null]);
    Object.defineProperties(body, { scrollHeight: { value: 900 }, clientHeight: { value: 400 } });
    await resize();
    expect(said()).toEqual(['0', 'region', 'heading']);
    inside(host, '.cf-drawer__close').focus();
    host.querySelector('button')?.remove();
    host.querySelector('input')?.remove();
    await press(inside(host, '.cf-drawer__close'), 'Tab', { shiftKey: true });
    expect(host.shadowRoot?.activeElement).toBe(body);
  });

  it('lets the page scroll again when it is taken off the page while it is open', async () => {
    const { host, dialog } = await drawer({ open: true });
    await vi.waitFor(() => expect(dialog.open).toBe(true));
    expect(locked()).toBe(true);
    host.remove();
    expect(locked()).toBe(false);
  });

  it('finishes the close when the browser closes it for Escape without asking, and sends no close event of its own', async () => {
    const { host, closes, dialog } = await drawer({ open: true });
    await vi.waitFor(() => expect(dialog.open).toBe(true));
    dialog.dispatchEvent(new Event('cancel'));
    dialog.removeAttribute('open');
    await vi.waitFor(() => expect([host.open, closes]).toEqual([false, [{ reason: 'escape' }]]));
  });

  it('tells a screen reader its heading and shows the footer only when it has actions', async () => {
    const { host } = await drawer();
    expect([inside(host, 'dialog').getAttribute('aria-labelledby'), inside(host, '#heading').textContent]).toEqual(['heading', 'Filters']);
    await send(inside(host, 'slot[name="footer"]'), new Event('slotchange'));
    expect(inside(host, '.cf-drawer__footer').hidden).toBe(false);
    const bare = await mountElement<DrawerHost>('cf-drawer', { heading: 'None' });
    await send(inside(bare, 'slot[name="footer"]'), new Event('slotchange'));
    expect(inside(bare, '.cf-drawer__footer').hidden).toBe(true);
  });

  it('puts the focus on the heading when the body has nothing to focus, and a close of a closed drawer leaves no reason behind', async () => {
    const host = await mountElement<DrawerHost>('cf-drawer', { heading: 'Notes', open: true }, '<p>Text</p>');
    const closes = heard(host, 'cf-close');
    await vi.waitFor(() => expect(inside(host, 'dialog').hasAttribute('open')).toBe(true));
    await vi.waitFor(() => expect(host.shadowRoot?.activeElement).toBe(inside(host, '#heading')));
    await host.close();
    await vi.waitFor(() => expect(closes).toHaveLength(1));
    await host.close('backdrop');
    await host.show();
    await vi.waitFor(() => expect(inside(host, 'dialog').hasAttribute('open')).toBe(true));
    inside<HTMLDialogElement>(host, 'dialog').close();
    await vi.waitFor(() => expect(closes).toEqual([{ reason: 'method' }, { reason: 'method' }]));
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['persistent'],
});
