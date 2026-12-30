import { afterEach, describe, expect, it, vi } from 'vitest';
import { lockScroll, unlockScroll } from '../../../shared/scroll-lock.ts';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import './modal-dialog.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, point, press, send, sendThroughSlot } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './modal-dialog.samples.ts';

interface DialogHost extends HTMLElement {
  open: boolean;
  show(): Promise<void>;
  close(reason?: string): Promise<void>;
}

const BODY = '<input id="name" /><button slot="footer">Save</button>';

// A dialog with a field in its body, the closes it has told the page about, and its native dialog.
async function dialogWith(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: DialogHost; closes: SettingValue[]; dialog: HTMLDialogElement }> {
  const host = await mountElement<DialogHost>('cf-modal-dialog', { heading: 'Budget', ...settings }, BODY);
  return { host, closes: heard(host, 'cf-close'), dialog: inside<HTMLDialogElement>(host, 'dialog') };
}

const attrs = (one: HTMLElement): Array<string | null> => ['role', 'aria-describedby'].map((name) => inside(one, 'dialog').getAttribute(name));

const hasScrollLockAttribute = (): boolean => document.documentElement.hasAttribute('data-cf-scroll-locked');

describe('modal-dialog', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('renders cf-modal-dialog with its defaults', async () => {
    const host = await mount('<cf-modal-dialog></cf-modal-dialog>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('opens with show, tells the page once, moves the focus into the body, and gives the focus back when it closes', async () => {
    const { host, closes, dialog } = await dialogWith();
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
    const { host, closes, dialog } = await dialogWith({ open: true });
    const reasons = async <Settled>(act: () => Promise<Settled>): Promise<void> => {
      await host.show();
      await vi.waitFor(() => expect(dialog.open).toBe(true));
      await act();
      await vi.waitFor(() => expect(dialog.open).toBe(false));
    };
    await reasons(() => Promise.resolve(dialog.dispatchEvent(new Event('cancel', { cancelable: true }))));
    await reasons(() => click(inside(host, '.cf-modal-dialog__close')));
    const frame = inside(host, '.cf-modal-dialog__frame');
    await reasons(async () => {
      await point(frame, 'pointerdown');
      await click(frame);
    });
    expect(closes).toEqual([{ reason: 'escape' }, { reason: 'close-button' }, { reason: 'backdrop' }]);
  });

  it('opens when it comes back to the page after the page set it open while it was away', async () => {
    const { host, dialog } = await dialogWith();
    host.remove();
    Reflect.set(host, 'open', true);
    document.body.append(host);
    await vi.waitFor(() => expect(dialog.open).toBe(true));
  });

  it('does not open while it is away from the page', async () => {
    const { host, dialog } = await dialogWith();
    host.remove();
    Reflect.set(host, 'open', true);
    await rendered();
    expect(dialog.open).toBe(false);
  });

  it('stays open on a backdrop click when it is persistent, and when the press began inside the panel', async () => {
    const { host, closes, dialog } = await dialogWith({ open: true, persistent: true });
    const frame = inside(host, '.cf-modal-dialog__frame');
    await point(frame, 'pointerdown');
    await click(frame);
    host.toggleAttribute('persistent', false);
    Reflect.set(host, 'persistent', false);
    await point(inside(host, '.cf-modal-dialog__surface'), 'pointerdown');
    await click(frame);
    expect([dialog.open, closes]).toEqual([true, []]);
  });

  it('keeps the focus inside: Shift+Tab wraps from the close button to the last action, Tab from the last action to the close button', async () => {
    const { host, dialog } = await dialogWith({ open: true });
    await vi.waitFor(() => expect(dialog.open).toBe(true));
    const close = inside(host, '.cf-modal-dialog__close');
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
    const { host, dialog } = await dialogWith({ open: true });
    await vi.waitFor(() => expect(dialog.open).toBe(true));
    const body = inside(host, '[part="body"]');
    const said = (): Array<string | null> => ['tabindex', 'role', 'aria-labelledby'].map((name) => body.getAttribute(name));
    expect(said()).toEqual([null, null, null]);
    Object.defineProperties(body, { scrollHeight: { value: 900 }, clientHeight: { value: 400 } });
    await resize();
    expect(said()).toEqual(['0', 'region', 'heading']);
    inside(host, '.cf-modal-dialog__close').focus();
    host.querySelector('button')?.remove();
    host.querySelector('input')?.remove();
    await press(inside(host, '.cf-modal-dialog__close'), 'Tab', { shiftKey: true });
    expect(host.shadowRoot?.activeElement).toBe(body);
  });

  it('lets the page scroll again when it is taken off the page while it is open', async () => {
    const { host, dialog } = await dialogWith({ open: true });
    await vi.waitFor(() => expect(dialog.open).toBe(true));
    expect(hasScrollLockAttribute()).toBe(true);
    host.remove();
    expect(hasScrollLockAttribute()).toBe(false);
  });

  it('tells a screen reader its heading and shows the footer only when it has actions', async () => {
    const { host } = await dialogWith();
    expect([inside(host, 'dialog').getAttribute('aria-labelledby'), inside(host, '#heading').textContent]).toEqual(['heading', 'Budget']);
    await send(inside(host, 'slot[name="footer"]'), new Event('slotchange'));
    expect(inside(host, '.cf-modal-dialog__footer').hidden).toBe(false);
    const bare = await mountElement<DialogHost>('cf-modal-dialog', { heading: 'None' });
    await send(inside(bare, 'slot[name="footer"]'), new Event('slotchange'));
    expect(inside(bare, '.cf-modal-dialog__footer').hidden).toBe(true);
  });

  it('is an alert dialog described by its body only when the alert setting is on', async () => {
    const { host } = await dialogWith({ alert: true });
    const plain = await dialogWith();
    expect([attrs(host), attrs(plain.host)]).toEqual([
      ['alertdialog', 'body'],
      [null, null],
    ]);
  });

  it('puts the focus on the heading when the body has nothing to focus, and a close of a closed drawer leaves no reason behind', async () => {
    const host = await mountElement<DialogHost>('cf-modal-dialog', { heading: 'Notes', open: true }, '<p>Text</p>');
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

// A new style sheet in a document makes the browser work out the style of every element of the page again, so a lock must not add one each time.
const locked = (): boolean => document.documentElement.getAttributeNames().some((name) => name.endsWith('-scroll-locked'));

describe('the scroll lock of the page', () => {
  it('adds its style sheet to the document once, however many times the page is locked', () => {
    lockScroll();
    const first = [...document.adoptedStyleSheets];
    unlockScroll();
    const open = [...document.adoptedStyleSheets];
    lockScroll();
    const second = [...document.adoptedStyleSheets];
    unlockScroll();
    expect(first.length).toBeGreaterThan(0);
    expect(open.map((sheet) => first.indexOf(sheet))).toEqual(first.map((_sheet, place) => place));
    expect(second.map((sheet) => first.indexOf(sheet))).toEqual(first.map((_sheet, place) => place));
  });

  it('locks the page until the last surface that locked it lets go', () => {
    lockScroll();
    lockScroll();
    unlockScroll();
    const one = locked();
    unlockScroll();
    expect([one, locked()]).toEqual([true, false]);
  });
});

const keep = (event: Event): void => event.preventDefault();

describe('a modal dialog that the page keeps open', () => {
  it('asks before the person closes it, and stays when the page prevents it', async () => {
    const host = await mountElement<DialogHost>('cf-modal-dialog', { heading: 'Edit', open: true });
    const asked = heard(host, 'cf-before-close');
    host.addEventListener('cf-before-close', keep);
    await click(inside(host, '[part="close-button"]'));
    expect([asked, host.open]).toEqual([[{ reason: 'close-button' }], true]);
    host.removeEventListener('cf-before-close', keep);
    await click(inside(host, '[part="close-button"]'));
    expect(host.open).toBe(false);
  });

  it('closes without a question when a script closes it', async () => {
    const host = await mountElement<DialogHost>('cf-modal-dialog', { heading: 'Edit', open: true });
    host.addEventListener('cf-before-close', keep);
    await host.close();
    expect(host.open).toBe(false);
  });

  it('comes back when the browser closes it although the page kept it', async () => {
    const host = await mountElement<DialogHost>('cf-modal-dialog', { heading: 'Edit', open: true });
    host.addEventListener('cf-before-close', keep);
    const dialog = inside<HTMLDialogElement>(host, 'dialog');
    await send(dialog, new Event('cancel', { cancelable: true }));
    dialog.close();
    await send(dialog, new Event('close'));
    expect([host.open, dialog.open]).toEqual([true, true]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['persistent'],
});
