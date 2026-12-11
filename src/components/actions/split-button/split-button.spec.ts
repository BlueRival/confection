import { describe, expect, it } from 'vitest';
import { opensAbove } from '../../../../spec-support/layout.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './split-button.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './split-button.samples.ts';

const TAGS = ['bx-split-button'];

describe('split-button', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-split-button with its defaults', async () => {
    const host = await mount('<bx-split-button></bx-split-button>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

const openMenu = async (): Promise<HTMLElement> => {
  const host = await mount<HTMLElement & { items: { label: string }[] }>('<bx-split-button open>Save request</bx-split-button>');
  host.items = [{ label: 'Save as draft' }, { label: 'Save and close' }];
  return host;
};

describe('where the menu of a split button opens', () => {
  it.each([
    { where: 'near the bottom of the window, with more room above', top: 700, above: true },
    { where: 'below the window, where a person sees neither side', top: 5000, above: false },
  ])('opens $where: above is $above', async ({ top, above }) => {
    expect(await opensAbove(openMenu, top, { surface: 'bx-split-button__menu', above: 'bx-split-button--above' })).toBe(above);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-split-button--above', 'bx-split-button--end'],
});
