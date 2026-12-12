import { describe, expect, it } from 'vitest';
import { opensAbove } from '../../../../spec-support/layout.ts';
import { mount } from '../../../../spec-support/mount.ts';
import './dropdown-menu.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './dropdown-menu.samples.ts';

describe('dropdown-menu', () => {
  it('renders bx-dropdown-menu with its defaults', async () => {
    const host = await mount('<bx-dropdown-menu></bx-dropdown-menu>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const openMenu = async (): Promise<HTMLElement> => {
  const host = await mount<HTMLElement & { items: { label: string }[] }>('<bx-dropdown-menu label="Actions" open></bx-dropdown-menu>');
  host.items = [{ label: 'Rename' }, { label: 'Remove' }];
  return host;
};

describe('where a dropdown menu opens', () => {
  it.each([
    { where: 'near the top of the window, with room below', top: 100, above: false },
    { where: 'near the bottom of the window, with more room above', top: 700, above: true },
    { where: 'below the window, where a person sees neither side', top: 5000, above: false },
  ])('opens $where: above is $above', async ({ top, above }) => {
    expect(await opensAbove(openMenu, top, { surface: 'bx-dropdown-menu__menu', above: 'bx-dropdown-menu--above' })).toBe(above);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-dropdown-menu--above', 'bx-dropdown-menu--end'],
});
