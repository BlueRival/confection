import { describe, expect, it } from 'vitest';
import { opensAbove } from '../../../../spec-support/layout.ts';
import { mount } from '../../../../spec-support/mount.ts';
import './tooltip.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './tooltip.samples.ts';

describe('tooltip', () => {
  it('renders bx-tooltip with its defaults', async () => {
    const host = await mount('<bx-tooltip></bx-tooltip>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('where a tooltip opens', () => {
  it.each([
    { where: 'near the bottom of the window, with more room above', placement: 'bottom', top: 700, above: true },
    { where: 'below the window, where a person sees neither side', placement: 'bottom', top: 5000, above: false },
    { where: 'above the window, set to open above', placement: 'top', top: -500, above: true },
  ])('opens $where: above is $above', async ({ placement, top, above }) => {
    const open = (): Promise<HTMLElement> => mount(`<bx-tooltip text="Exports the findings" placement="${placement}" open><button>Export</button></bx-tooltip>`);
    expect(await opensAbove(open, top, { surface: 'bx-tooltip__bubble', above: 'bx-tooltip--above' })).toBe(above);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['delay', 'disabled', 'placement'],
  classes: ['bx-tooltip--align-end', 'bx-tooltip--align-start'],
});
