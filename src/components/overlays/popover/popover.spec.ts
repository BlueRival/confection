import { afterEach, describe, expect, it, vi } from 'vitest';
import { opensAbove } from '../../../../spec-support/layout.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './popover.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './popover.samples.ts';

const TAGS = ['bx-popover'];

describe('popover', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-popover with its defaults', async () => {
    const host = await mount('<bx-popover></bx-popover>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

// The page of a spec file loads no stylesheet, so the lengths that the popover reads from its styles are given here: every length it asks for is 8 pixels.
describe('where a popover opens', () => {
  afterEach(() => vi.restoreAllMocks());

  it.each([
    { where: 'near the bottom of the window, with more room above', placement: 'start', top: 700, above: true },
    { where: 'below the window, where a person sees neither side', placement: 'start', top: 5000, above: false },
  ])('opens $where: above is $above', async ({ placement, top, above }) => {
    vi.spyOn(window, 'getComputedStyle').mockReturnValue({ direction: 'ltr', fontSize: '16px', getPropertyValue: () => '8px' } as unknown as CSSStyleDeclaration);
    const open = (): Promise<HTMLElement> => mount(`<bx-popover heading="Project owner" trigger-label="Details" placement="${placement}" open>The team owns the project.</bx-popover>`);
    expect(await opensAbove(open, top, { surface: 'bx-popover__panel', above: 'bx-popover--above' })).toBe(above);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-popover--above'],
});
