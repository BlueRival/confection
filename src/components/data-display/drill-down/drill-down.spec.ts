import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './drill-down.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './drill-down.samples.ts';

describe('drill-down', () => {
  it('renders bx-drill-down with its defaults', async () => {
    const host = await mount('<bx-drill-down></bx-drill-down>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['filterLabel', 'level'],
  classes: ['bx-drill-down__item', 'bx-drill-down__link'],
});
