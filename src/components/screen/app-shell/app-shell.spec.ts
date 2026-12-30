import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './app-shell.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { inside, send } from '../../../../spec-support/user.ts';
import { samples } from './app-shell.samples.ts';

describe('app-shell', () => {
  it('renders cf-app-shell with its defaults', async () => {
    const host = await mount('<cf-app-shell></cf-app-shell>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('app shell behavior', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('the skip link moves the focus to the main region and stops the native jump', async () => {
    const host = await mountElement('cf-app-shell', { skipLabel: 'Skip it' }, '<p>Content</p>');
    const main = inside(host, 'main');
    const scrolled = vi.fn();
    main.scrollIntoView = scrolled;
    const link = inside(host, '[part="skip-link"]');
    const click = await send(link, new MouseEvent('click', { bubbles: true, cancelable: true, composed: true }));
    expect([link.textContent, click.defaultPrevented, host.shadowRoot?.activeElement === main, scrolled.mock.calls]).toEqual([
      'Skip it',
      true,
      true,
      [[{ block: 'start' }]],
    ]);
  });

  it('keeps the navigation below the header, whatever the height of the header is', async () => {
    const resize = mockResizes();
    const host = await mountElement('cf-app-shell', {}, '<header slot="header">Top</header><nav slot="nav">Menu</nav>');
    const size = (): string => inside(host, '[part="base"]').style.getPropertyValue('--_header-size');
    const header = inside(host, '[part="header"]');
    const sizes = [size()];
    for (const height of [70, 124]) {
      Object.defineProperty(header, 'offsetHeight', { value: height, configurable: true });
      await resize();
      sizes.push(size());
    }
    expect(sizes).toEqual(['', '70px', '124px']);
    // It still does after the page has moved the shell to another place.
    const other = document.body.appendChild(document.createElement('div'));
    other.append(host);
    Object.defineProperty(header, 'offsetHeight', { value: 50, configurable: true });
    await resize();
    expect(size()).toBe('50px');
  });

  it('lets the header move with the page when it is static, and keeps it at the top of the window otherwise', async () => {
    const host = await mountElement('cf-app-shell', {}, '<header slot="header">Top</header>');
    const isStatic = (): boolean => inside(host, '[part="base"]').classList.contains('cf-app-shell--header-static');
    const before = isStatic();
    host.setAttribute('header', 'static');
    await send(host, new Event('x'));
    expect([before, isStatic()]).toEqual([false, true]);
    expect(inside(host, '[part="base"]').style.getPropertyValue('--_header-size')).toBe('0px');
  });

  it('draws the navigation, banner and pane only when they have content, and sets compact density on the host', async () => {
    const bare = await mountElement('cf-app-shell');
    expect([
      bare.shadowRoot?.querySelector('[part="nav"]'),
      bare.shadowRoot?.querySelector('[part="banner"]'),
      bare.shadowRoot?.querySelector('[part="pane"]'),
      inside(bare, '[part="base"]').classList.contains('cf-app-shell--no-nav'),
    ]).toEqual([null, null, null, true]);
    const full = await mountElement(
      'cf-app-shell',
      { paneLabel: 'Details', density: 'compact' },
      '<nav slot="nav">Menu</nav><div slot="pane">Side</div>',
    );
    expect([
      full.shadowRoot?.querySelector('[part="nav"]') !== null,
      inside(full, '[part="pane"]').getAttribute('aria-label'),
      full.getAttribute('data-density'),
    ]).toEqual([true, 'Details', 'compact']);
    Reflect.set(full, 'density', 'default');
    await send(full, new Event('x'));
    expect(full.hasAttribute('data-density')).toBe(false);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['banner'],
  slots: ['banner'],
  settings: ['paneLabel'],
});
