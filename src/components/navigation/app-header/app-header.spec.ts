import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './app-header.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, leave, point, press, sendThroughSlot, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './app-header.samples.ts';

interface HeaderHost extends HTMLElement {
  menuOpen: boolean;
}

const NAV = '<nav slot="navigation"><a href="#home">Home</a><button type="button">Other</button></nav>';
const withMenu = (settings: Record<string, SettingValue> = {}): Promise<HeaderHost> =>
  mountElement<HeaderHost>('cf-app-header', { serviceName: 'Portal', ...settings }, NAV);
const menuButton = (host: HTMLElement): HTMLElement => inside(host, '[part="menu-button"]');

describe('app-header', () => {
  it('renders cf-app-header with its defaults', async () => {
    const host = await mount('<cf-app-header></cf-app-header>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('shows the names, links them when it has an address, and hides what has no content', async () => {
    const host = await mountElement<HeaderHost>('cf-app-header', { serviceName: 'Portal', accountName: 'Team' });
    expect(textsOf(host, '[part="identity"] span')).toEqual(['Portal', 'Team']);
    expect(inside(host, '[part="identity"]').localName).toBe('div');
    expect(allInside(host, '.cf-app-header__search, .cf-app-header__actions, .cf-app-header__logo').map((one) => one.hasAttribute('hidden'))).toEqual(
      [true, true, true],
    );
    expect(allInside(host, '[part="menu-button"]')).toHaveLength(0);
    Reflect.set(host, 'accountName', '');
    await click(host);
    expect(textsOf(host, '[part="identity"] span')).toEqual(['Portal']);
    host.setAttribute('hide-brand-band', '');
    Reflect.set(host, 'href', '#home');
    await click(host);
    expect(inside(host, '[part="identity"]').getAttribute('href')).toBe('#home');
    expect(allInside(host, '[part="band"]')).toHaveLength(0);
  });

  it('opens and closes the navigation from the menu button, tells the page, and tells a screen reader', async () => {
    const host = await withMenu({ menuLabel: 'Sections' });
    const toggles = heard(host, 'cf-toggle');
    const button = menuButton(host);
    expect([button.getAttribute('aria-expanded'), button.getAttribute('aria-label')]).toEqual(['false', 'Sections']);
    await click(button);
    expect([host.menuOpen, button.getAttribute('aria-expanded'), host.getAttribute('menu-open')]).toEqual([true, 'true', '']);
    expect(inside(host, 'header').classList.contains('cf-app-header--menu-open')).toBe(true);
    await click(button);
    expect([host.menuOpen, button.getAttribute('aria-expanded')]).toEqual([false, 'false']);
    expect(toggles).toEqual([{ open: true }, { open: false }]);
  });

  it('closes with Escape and returns the focus to the menu button', async () => {
    const host = await withMenu({ menuOpen: true });
    const toggles = heard(host, 'cf-toggle');
    const escape = await press(host, 'Escape');
    expect([host.menuOpen, escape.defaultPrevented, host.shadowRoot?.activeElement]).toEqual([false, true, menuButton(host)]);
    expect((await press(host, 'Escape')).defaultPrevented).toBe(false);
    expect(toggles).toEqual([{ open: false }]);
  });

  it('closes when a link of the navigation is chosen, and stays open for what is not a link', async () => {
    const host = await withMenu({ menuOpen: true });
    await sendThroughSlot(present(host.querySelector('button')), inside(host, '#navigation'), new MouseEvent('click'));
    expect(host.menuOpen).toBe(true);
    await sendThroughSlot(present(host.querySelector('a')), inside(host, '#navigation'), new MouseEvent('click'));
    expect(host.menuOpen).toBe(false);
  });

  it('closes on a press outside and when the focus leaves, and stays open for what is inside', async () => {
    const host = await withMenu({ menuOpen: true });
    const toggles = heard(host, 'cf-toggle');
    await point(inside(host, 'header'), 'pointerdown');
    await leave(host, host.querySelector('button'));
    expect(host.menuOpen).toBe(true);
    await point(document.body, 'pointerdown');
    expect(host.menuOpen).toBe(false);
    await click(menuButton(host));
    await leave(host, document.body);
    expect([host.menuOpen, toggles]).toEqual([false, [{ open: false }, { open: true }, { open: false }]]);
  });
});

checkContract(import.meta.dirname, samples, { classes: ['cf-app-header__action'] });
