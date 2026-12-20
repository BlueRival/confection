import { describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './icon-button.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside } from '../../../../spec-support/user.ts';
import { samples } from './icon-button.samples.ts';

describe('icon-button', () => {
  it('renders cf-icon-button with its defaults', async () => {
    const host = await mount('<cf-icon-button></cf-icon-button>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('toggles on a click, tells the page once with the new state, and says it in aria-pressed', async () => {
    const host = await mountElement<HTMLElement & { pressed: boolean }>('cf-icon-button', { label: 'Bold', toggle: true });
    const toggles = heard(host, 'cf-toggle');
    const button = inside(host, 'button');
    await click(button);
    expect([host.pressed, button.getAttribute('aria-pressed'), toggles]).toEqual([true, 'true', [{ pressed: true }]]);
    await click(button);
    expect([host.pressed, button.getAttribute('aria-pressed'), toggles.length]).toEqual([false, 'false', 2]);
  });

  it('stays focusable when disabled, blocks the click, and does not toggle', async () => {
    const host = await mountElement<HTMLElement & { pressed: boolean }>('cf-icon-button', { label: 'Bold', toggle: true, disabled: true });
    const toggles = heard(host, 'cf-toggle');
    const button = inside(host, 'button');
    const event = await click(button);
    expect([host.pressed, toggles.length, event.defaultPrevented]).toEqual([false, 0, true]);
    expect([button.getAttribute('aria-disabled'), button.hasAttribute('disabled')]).toEqual(['true', false]);
  });

  it('is a link with an href, and a disabled link has no href', async () => {
    const host = await mountElement('cf-icon-button', { label: 'Home', href: '/home', toggle: true });
    const toggles = heard(host, 'cf-toggle');
    await click(inside(host, 'a'));
    expect([inside(host, 'a').getAttribute('href'), toggles.length]).toEqual(['/home', 0]);
    const off = await mountElement('cf-icon-button', { label: 'Home', href: '/home', disabled: true });
    const link = inside(off, 'a');
    expect([link.hasAttribute('href'), link.getAttribute('aria-disabled')]).toEqual([false, 'true']);
  });

  it.each([
    [{ badge: '3', badgeLabel: '3 unread' }, 'Inbox, 3 unread', '3'],
    [{ badge: '3' }, 'Inbox, 3', '3'],
    [{ dot: true, badgeLabel: 'new mail' }, 'Inbox, new mail', ''],
    [{ dot: true, badge: '3' }, 'Inbox, 3', '3'],
    [{ badgeLabel: 'new mail' }, 'Inbox', undefined],
  ])('says what its count or dot means in its name and its tooltip: %o', async (settings, name, shown) => {
    const host = await mountElement('cf-icon-button', { label: 'Inbox', ...settings });
    const mark = host.shadowRoot?.querySelector('[part="badge"]');
    expect([inside(host, 'button').getAttribute('aria-label'), Reflect.get(inside(host, 'cf-tooltip'), 'text'), mark?.textContent]).toEqual([
      name,
      name,
      shown,
    ]);
  });

  it('warns the developer once about a dot that says nothing to a screen reader', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    await mountElement('cf-icon-button', { label: 'Inbox', dot: true });
    const calls = warn.mock.calls.map(([text]) => text);
    warn.mockRestore();
    expect(calls).toEqual(['cf-icon-button needs a badge-label: it says what the dot means.']);
  });
});

describe('the warning of an icon button', () => {
  it('is not repeated when the button is drawn again', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const host = await mountElement('cf-icon-button', { label: 'Inbox', dot: true });
    Reflect.set(host, 'dot', false);
    await rendered();
    Reflect.set(host, 'dot', true);
    await rendered();
    const calls = warn.mock.calls.length;
    warn.mockRestore();
    expect(calls).toBe(1);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['badgeLabel', 'pressed', 'target'],
});
