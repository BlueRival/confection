import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './side-navigation.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { samples } from './side-navigation.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heardToggles, inside, press, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';

describe('side-navigation', () => {
  it('renders cf-side-navigation with its defaults', async () => {
    const host = await mount('<cf-side-navigation></cf-side-navigation>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const ITEMS = [
  { label: 'Overview', href: '#overview', icon: 'home' },
  {
    label: 'Orders',
    children: [
      { label: 'Open', href: '#open' },
      { label: 'Closed', href: '#closed', current: true },
    ],
  },
  { label: 'Reports', children: [{ label: 'Monthly', href: '#monthly' }] },
];
const expanded = (host: HTMLElement): (string | null)[] => allInside(host, '[part="expander"]').map((one) => one.getAttribute('aria-expanded'));
const shownLists = (host: HTMLElement): boolean[] => allInside(host, '.cf-side-navigation__sublist').map((one) => !one.hidden);

describe('how a person uses a side navigation', () => {
  it('starts with the group of the current page open, and opens and closes a group by its chevron', async () => {
    const host = await mountElement('cf-side-navigation', { items: ITEMS });
    const toggles = heardToggles(host);
    expect([expanded(host), shownLists(host)]).toEqual([
      ['true', 'false'],
      [true, false],
    ]);
    await click(present(allInside(host, '[part="expander"]')[1]));
    await click(present(allInside(host, '[part="expander"]')[0]));
    expect([expanded(host), shownLists(host)]).toEqual([
      ['false', 'true'],
      [false, true],
    ]);
    expect(toggles).toEqual([
      { open: true, label: 'Reports' },
      { open: false, label: 'Orders' },
    ]);
  });

  it('opens the group of the page that becomes current later', async () => {
    const host = await mountElement('cf-side-navigation', { items: [ITEMS[2]] });
    Reflect.set(host, 'items', [{ label: 'Reports', children: [{ label: 'Monthly', href: '#monthly', current: true }] }]);
    await rendered();
    expect(expanded(host)).toEqual(['true']);
  });

  it('opens the narrow list by its button, and closes it with Escape, which puts the focus on the button', async () => {
    const host = await mountElement('cf-side-navigation', { items: ITEMS });
    const toggles = heardToggles(host);
    const toggle = inside(host, '[part="toggle"]');
    const closed = await press(inside(host, '[part="link"]'), 'Escape');
    expect([closed.defaultPrevented, host.shadowRoot?.activeElement === toggle]).toEqual([false, false]);
    await click(toggle);
    expect([toggle.getAttribute('aria-expanded'), host.hasAttribute('open')]).toEqual(['true', true]);
    await press(inside(host, '[part="link"]'), 'Escape');
    expect([toggle.getAttribute('aria-expanded'), host.shadowRoot?.activeElement === toggle]).toEqual(['false', true]);
    expect(toggles).toEqual([{ open: true }, { open: false }]);
  });

  it('marks the current page, sends a group without an address to its first page, and names the icons of a rail', async () => {
    const host = await mountElement('cf-side-navigation', { items: ITEMS, collapsed: true });
    expect(textsOf(host, '[aria-current="page"]')).toEqual(['Closed']);
    const top = allInside(host, '[part="link"]:not(.cf-side-navigation__link--child)');
    expect(top.map((link) => [link.getAttribute('href'), link.title])).toEqual([
      ['#overview', 'Overview'],
      ['#open', 'Orders'],
      ['#monthly', 'Reports'],
    ]);
  });
});

const size = (): string => document.documentElement.style.getPropertyValue('--_header-size');

describe('a side navigation that stays in view', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    document.querySelector('.cf-band--sticky')?.remove();
    document.documentElement.removeAttribute('style');
  });

  it('gives the page the height of a header that stays at the top, also of one that comes later, and stops when it leaves', async () => {
    const resize = mockResizes();
    const host = await mountElement('cf-side-navigation', { items: ITEMS, sticky: true });
    await resize();
    expect(size()).toBe('0px');
    const header = document.body.appendChild(document.createElement('header'));
    header.className = 'cf-band--sticky';
    header.style.position = 'sticky';
    Object.defineProperty(header, 'offsetHeight', { value: 70, configurable: true });
    await resize();
    expect(size()).toBe('70px');
    host.remove();
    Object.defineProperty(header, 'offsetHeight', { value: 90, configurable: true });
    await resize();
    expect(size()).toBe('70px');
  });

  it('measures nothing until it is sticky', async () => {
    const resize = mockResizes();
    const host = await mountElement('cf-side-navigation', { items: ITEMS });
    await resize();
    const before = size();
    host.setAttribute('sticky', '');
    await rendered();
    await resize();
    expect([before, size()]).toEqual(['', '0px']);
  });
});

checkContract(import.meta.dirname, samples, { settings: ['sticky'] });
