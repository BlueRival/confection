import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './confirmation-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { inside, send } from '../../../../spec-support/user.ts';
import { samples } from './confirmation-page.samples.ts';

describe('confirmation-page', () => {
  it('renders bx-confirmation-page with its defaults', async () => {
    const host = await mount('<bx-confirmation-page></bx-confirmation-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('confirmation page behavior', () => {
  it('the skip link moves the focus to the main region and stops the native jump', async () => {
    const host = await mountElement('bx-confirmation-page', { heading: 'Done' }, '<p slot="header">Header</p>');
    const link = inside(host, '[part="skip-link"]');
    const main = inside(host, 'main');
    main.scrollIntoView = vi.fn();
    const click = await send(link, new MouseEvent('click', { bubbles: true, cancelable: true, composed: true }));
    expect([click.defaultPrevented, host.shadowRoot?.activeElement === main, vi.mocked(main.scrollIntoView).mock.calls]).toEqual([true, true, [[{ block: 'start' }]]]);
  });

  it('draws the skip link only when there is a banner or a header', async () => {
    const plain = await mountElement('bx-confirmation-page', { heading: 'Done' });
    const banner = await mountElement('bx-confirmation-page', { heading: 'Done' }, '<p slot="banner">Notice</p>');
    expect([plain.shadowRoot?.querySelector('[part="skip-link"]'), banner.shadowRoot?.querySelector('[part="skip-link"]') !== null]).toEqual([null, true]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['banner', 'footer', 'header', 'skip-link'],
  slots: ['banner', 'footer', 'header'],
});
