import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './menu-button.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { ICON_PATHS } from '../../../shared/icon/icon-paths.ts';
import { click, heard, inside, press, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './menu-button.samples.ts';

describe('menu-button', () => {
  it('renders cf-menu-button with its defaults', async () => {
    const host = await mount('<cf-menu-button></cf-menu-button>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const ITEMS = [
  { label: 'Import', value: 'import' },
  { label: 'Settings', value: 'settings' },
];

// The markup of an icon as the page holds it, so that the one drawn and the one expected are written the same way.
const drawn = (name: keyof typeof ICON_PATHS): string => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.innerHTML = ICON_PATHS[name];
  return svg.innerHTML;
};
const glyph = (host: HTMLElement): string => inside(host, '[part="trigger"] svg').innerHTML;

describe('what a menu button does differently from a dropdown menu', () => {
  it('shows the menu icon with the label Menu, and the close icon while the menu is open', async () => {
    const host = await mountElement('cf-menu-button', { items: ITEMS });
    const trigger = inside(host, '[part="trigger"]');
    expect([textsOf(host, '[part="trigger"]'), glyph(host)]).toEqual([['Menu'], drawn('menu')]);
    await click(trigger);
    expect([trigger.getAttribute('aria-expanded'), glyph(host)]).toEqual(['true', drawn('close')]);
    await press(trigger, 'Escape');
    expect(glyph(host)).toBe(drawn('menu'));
  });

  it('keeps a leading icon that is not the menu icon while open, and drops the label when only the icon shows', async () => {
    const host = await mountElement('cf-menu-button', { items: ITEMS, leadingIcon: 'person', open: true });
    expect(glyph(host)).toBe(drawn('person'));
    Reflect.set(host, 'iconOnly', true);
    await rendered();
    expect(textsOf(host, '[part="trigger"] span')).toEqual([]);
  });

  it('opens by the arrow keys and tells the page the chosen value, as a dropdown menu does', async () => {
    const host = await mountElement('cf-menu-button', { items: ITEMS });
    const chosen = heard(host, 'cf-select');
    await press(inside(host, '[part="trigger"]'), 'ArrowDown');
    await click(inside(host, '[role="menuitem"]'));
    expect(chosen).toEqual([{ value: 'import' }]);
  });
});

// The samples of the dropdown menu show these parts, which come from the same file.
checkContract(import.meta.dirname, samples, {
  parts: ['heading', 'shortcut', 'mark'],
  classes: ['cf-menu-button__icon--open'],
});
