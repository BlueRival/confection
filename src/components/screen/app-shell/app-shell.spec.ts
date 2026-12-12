import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './app-shell.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { inside, send } from '../../../../spec-support/user.ts';
import { samples } from './app-shell.samples.ts';

describe('app-shell', () => {
  it('renders bx-app-shell with its defaults', async () => {
    const host = await mount('<bx-app-shell></bx-app-shell>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('app shell behavior', () => {
  it('the skip link moves the focus to the main region and stops the native jump', async () => {
    const host = await mountElement('bx-app-shell', { skipLabel: 'Skip it' }, '<p>Content</p>');
    const main = inside(host, 'main');
    main.scrollIntoView = vi.fn();
    const link = inside(host, '[part="skip-link"]');
    const click = await send(link, new MouseEvent('click', { bubbles: true, cancelable: true, composed: true }));
    expect([link.textContent, click.defaultPrevented, host.shadowRoot?.activeElement === main, vi.mocked(main.scrollIntoView).mock.calls]).toEqual(['Skip it', true, true, [[{ block: 'start' }]]]);
  });

  it('draws the navigation, banner and pane only when they have content, and sets compact density on the host', async () => {
    const bare = await mountElement('bx-app-shell');
    expect([bare.shadowRoot?.querySelector('[part="nav"]'), bare.shadowRoot?.querySelector('[part="banner"]'), bare.shadowRoot?.querySelector('[part="pane"]'), inside(bare, '[part="base"]').classList.contains('bx-app-shell--no-nav')]).toEqual([null, null, null, true]);
    const full = await mountElement('bx-app-shell', { paneLabel: 'Details', density: 'compact' }, '<nav slot="nav">Menu</nav><div slot="pane">Side</div>');
    expect([full.shadowRoot?.querySelector('[part="nav"]') !== null, inside(full, '[part="pane"]').getAttribute('aria-label'), full.getAttribute('data-density')]).toEqual([true, 'Details', 'compact']);
    Reflect.set(full, 'density', 'default');
    await send(full, new Event('x'));
    expect(full.hasAttribute('data-density')).toBe(false);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['banner'],
  slots: ['banner'],
  settings: ['density', 'paneLabel'],
  classes: ['bx-app-shell__actions', 'bx-app-shell__page-header', 'bx-app-shell__titles'],
});
