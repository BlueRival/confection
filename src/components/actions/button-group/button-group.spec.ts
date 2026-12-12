import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './button-group.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './button-group.samples.ts';

describe('button-group', () => {
  it('renders bx-button-group with its defaults', async () => {
    const host = await mount('<bx-button-group></bx-button-group>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['orientation', 'variant'],
  classes: ['bx-button-group--stack-narrow', 'bx-button-group--stacked', 'bx-button-group__item'],
});
