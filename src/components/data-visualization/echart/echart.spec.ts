import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './echart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './echart.samples.ts';

describe('echart', () => {
  it('renders bx-echart with its defaults', async () => {
    const host = await mount('<bx-echart></bx-echart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['colorStart', 'height'],
});
