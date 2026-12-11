import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './combobox.tsx';
import { placePopup } from '../../../shared/popup';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './combobox.samples.ts';

const TAGS = ['bx-combobox'];

describe('combobox', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-combobox with its defaults', async () => {
    const host = await mount('<bx-combobox></bx-combobox>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

// A popup of 200 by 300 pixels, and an anchor whose top edge is at the given distance from the top of a window that is 800 pixels tall.
const placed = (top: number): { above: boolean; end: boolean } => {
  const popup = document.createElement('div');
  Object.defineProperty(popup, 'offsetHeight', { value: 300 });
  Object.defineProperty(popup, 'offsetWidth', { value: 200 });
  const anchor = document.createElement('div');
  anchor.getBoundingClientRect = () => new DOMRect(16, top, 200, 40);
  Object.defineProperty(window, 'innerHeight', { value: 800, configurable: true });
  Object.defineProperty(window, 'innerWidth', { value: 1280, configurable: true });
  return placePopup(popup, anchor);
};

describe('where the list of a combobox opens', () => {
  it.each([
    { where: 'near the top of the window, with room below', top: 100, above: false },
    { where: 'near the bottom of the window, with more room above', top: 700, above: true },
    { where: 'below the window, where a person sees neither side', top: 5000, above: false },
    { where: 'above the window, where a person sees neither side', top: -500, above: false },
  ])('opens $where: above is $above', ({ top, above }) => {
    expect(placed(top).above).toBe(above);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['message'],
  settings: ['debounce', 'filterErrorText', 'loadingText', 'name', 'noResultsText', 'optional', 'valueLabel'],
  classes: [
    'bx-combobox--above', 'bx-combobox__checkbox', 'bx-combobox__message', 'bx-combobox__option--active', 'bx-combobox__option--multiple',
    'bx-combobox__option-hint',
  ],
});
