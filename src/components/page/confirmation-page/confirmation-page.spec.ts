import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './confirmation-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './confirmation-page.samples.ts';

describe('confirmation-page', () => {
  it('renders cf-confirmation-page with its defaults', async () => {
    const host = await mount('<cf-confirmation-page></cf-confirmation-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('confirmation page behavior', () => {
  it('the skip link moves the focus to the main region and stops the native jump', async () => {
    const host = await mountElement('cf-confirmation-page', { heading: 'Done' }, '<p slot="header">Header</p>');
    const link = inside(host, '[part="skip-link"]');
    const main = inside(host, 'main');
    main.scrollIntoView = vi.fn();
    const click = await send(link, new MouseEvent('click', { bubbles: true, cancelable: true, composed: true }));
    expect([click.defaultPrevented, host.shadowRoot?.activeElement === main, vi.mocked(main.scrollIntoView).mock.calls]).toEqual([
      true,
      true,
      [[{ block: 'start' }]],
    ]);
  });

  it('draws the skip link only when there is a banner or a header', async () => {
    const plain = await mountElement('cf-confirmation-page', { heading: 'Done' });
    const banner = await mountElement('cf-confirmation-page', { heading: 'Done' }, '<p slot="banner">Notice</p>');
    expect([plain.shadowRoot?.querySelector('[part="skip-link"]'), banner.shadowRoot?.querySelector('[part="skip-link"]') !== null]).toEqual([
      null,
      true,
    ]);
  });

  it('draws each part only when the page gives what is in it, with the next steps one heading level below the title', async () => {
    const partsOf = (host: HTMLElement): string[] =>
      ['header', 'reference', 'receipt', 'next', 'links', 'footer'].filter((part) => allInside(host, `[part="${part}"]`).length > 0);
    expect(partsOf(await mountElement('cf-confirmation-page', { heading: 'Done' }))).toEqual([]);
    const full = await mountElement(
      'cf-confirmation-page',
      { heading: 'Done', headingLevel: 2, reference: 'A-1', email: 'sam@example.com', links: [{ label: 'Home', href: '/' }] },
      '<p slot="header">Header</p><p>We call you.</p><p slot="footer">Footer</p>',
    );
    expect(partsOf(full)).toEqual(['header', 'reference', 'receipt', 'next', 'links', 'footer']);
    expect([textsOf(full, '[part="reference"]'), textsOf(full, '[part="receipt"]'), textsOf(full, 'h3')]).toEqual([
      ['Request A-1'],
      ['We sent a confirmation to sam@example.com.'],
      ['What happens next'],
    ]);
    expect(textsOf(full, '[part="link"]')).toEqual(['Home']);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['banner', 'footer', 'header', 'skip-link'],
  slots: ['banner', 'footer', 'header'],
});
