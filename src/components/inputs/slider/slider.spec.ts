import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './slider.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './slider.samples.ts';

describe('slider', () => {
  it('renders bx-slider with its defaults', async () => {
    const host = await mount('<bx-slider></bx-slider>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['name', 'required'],
  classes: ['bx-slider__number'],
});
