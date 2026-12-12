import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './scroll-wrapper.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './scroll-wrapper.samples.ts';

describe('scroll-wrapper', () => {
  it('renders bx-scroll-wrapper with its defaults', async () => {
    const host = await mount('<bx-scroll-wrapper></bx-scroll-wrapper>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-scroll-wrapper', 'bx-scroll-wrapper--framed', 'bx-scroll-wrapper__frame', 'bx-scroll-wrapper__scroller'],
});
