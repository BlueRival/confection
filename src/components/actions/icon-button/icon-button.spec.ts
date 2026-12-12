import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './icon-button.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside } from '../../../../spec-support/user.ts';
import { samples } from './icon-button.samples.ts';

describe('icon-button', () => {
  it('renders bx-icon-button with its defaults', async () => {
    const host = await mount('<bx-icon-button></bx-icon-button>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('toggles on a click, tells the page once with the new state, and says it in aria-pressed', async () => {
    const host = await mountElement<HTMLElement & { pressed: boolean }>('bx-icon-button', { label: 'Bold', toggle: true });
    const toggles = heard(host, 'bx-toggle');
    const button = inside(host, 'button');
    await click(button);
    expect([host.pressed, button.getAttribute('aria-pressed'), toggles]).toEqual([true, 'true', [{ pressed: true }]]);
    await click(button);
    expect([host.pressed, button.getAttribute('aria-pressed'), toggles.length]).toEqual([false, 'false', 2]);
  });

  it('stays focusable when disabled, blocks the click, and does not toggle', async () => {
    const host = await mountElement<HTMLElement & { pressed: boolean }>('bx-icon-button', { label: 'Bold', toggle: true, disabled: true });
    const toggles = heard(host, 'bx-toggle');
    const button = inside(host, 'button');
    const event = await click(button);
    expect([host.pressed, toggles.length, event.defaultPrevented]).toEqual([false, 0, true]);
    expect([button.getAttribute('aria-disabled'), button.hasAttribute('disabled')]).toEqual(['true', false]);
  });

  it('is a link with an href, and a disabled link has no href', async () => {
    const host = await mountElement('bx-icon-button', { label: 'Home', href: '/home', toggle: true });
    const toggles = heard(host, 'bx-toggle');
    await click(inside(host, 'a'));
    expect([inside(host, 'a').getAttribute('href'), toggles.length]).toEqual(['/home', 0]);
    const off = await mountElement('bx-icon-button', { label: 'Home', href: '/home', disabled: true });
    const link = inside(off, 'a');
    expect([link.hasAttribute('href'), link.getAttribute('aria-disabled')]).toEqual([false, 'true']);
  });

});

checkContract(import.meta.dirname, samples, {
  parts: ['button', 'icon'],
  settings: ['pressed', 'target'],
  classes: ['bx-icon-button__icon--lg'],
});
