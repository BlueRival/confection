import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './sign-in-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './sign-in-page.samples.ts';

describe('sign-in-page', () => {
  it('renders cf-sign-in-page with its defaults', async () => {
    const host = await mount('<cf-sign-in-page></cf-sign-in-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('sign in page behavior', () => {
  it('tells the page once per click that the reader wants to sign in, and draws no skip link without a header', async () => {
    const host = await mountElement('cf-sign-in-page', { heading: 'Sign in' }, 'Use your account.');
    const signIns = heard(host, 'cf-sign-in');
    await click(inside(host, '[part="button"]'));
    await click(inside(host, '[part="button"]'));
    expect([signIns, host.shadowRoot?.querySelector('[part="skip-link"]')]).toEqual([[null, null], null]);
  });

  it('shows the redirect to a screen reader and busy on the button, and clears it again', async () => {
    const host = await mountElement('cf-sign-in-page', { heading: 'Sign in', redirecting: true, redirectingText: 'Going on' });
    const state = () => [textsOf(host, '[part="status"]')[0], Reflect.get(inside(host, '[part="button"]'), 'loading')];
    expect(state()).toEqual(['Going on', true]);
    Reflect.set(host, 'redirecting', false);
    await send(host, new Event('x'));
    expect(state()).toEqual(['', false]);
  });

  it('the skip link, drawn with a header, moves the focus to the main region and stops the native jump', async () => {
    const host = await mountElement('cf-sign-in-page', { heading: 'Sign in' }, '<p slot="header">Header</p>');
    const main = inside(host, 'main');
    main.scrollIntoView = vi.fn();
    const skipClick = await send(inside(host, '[part="skip-link"]'), new MouseEvent('click', { bubbles: true, cancelable: true, composed: true }));
    expect([skipClick.defaultPrevented, host.shadowRoot?.activeElement === main, vi.mocked(main.scrollIntoView).mock.calls]).toEqual([
      true,
      true,
      [[{ block: 'start' }]],
    ]);
  });

  it('lists the help links, and none when there are none', async () => {
    const host = await mountElement('cf-sign-in-page', {
      heading: 'Sign in',
      help: [
        { label: 'Help', href: '#h' },
        { label: 'Contact', href: '#c' },
      ],
    });
    expect([textsOf(host, '[part="help"] cf-link'), allInside(host, '[part="help"] cf-link').map((link) => Reflect.get(link, 'href'))]).toEqual([
      ['Help', 'Contact'],
      ['#h', '#c'],
    ]);
    const bare = await mountElement('cf-sign-in-page', { heading: 'Sign in' });
    expect(bare.shadowRoot?.querySelector('[part="help"]')).toBeNull();
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['skip-link'],
  settings: ['redirectingText', 'skipLabel'],
});
