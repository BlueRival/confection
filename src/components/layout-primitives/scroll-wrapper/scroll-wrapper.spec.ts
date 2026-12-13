import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './scroll-wrapper.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './scroll-wrapper.samples.ts';

describe('scroll-wrapper', () => {
  it('renders cf-scroll-wrapper with its defaults', async () => {
    const host = await mount('<cf-scroll-wrapper></cf-scroll-wrapper>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-scroll-wrapper', 'cf-scroll-wrapper--framed', 'cf-scroll-wrapper__frame', 'cf-scroll-wrapper__scroller'],
});
