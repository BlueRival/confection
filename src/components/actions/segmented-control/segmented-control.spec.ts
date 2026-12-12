import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './segmented-control-option.tsx';
import './segmented-control.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './segmented-control.samples.ts';

describe('segmented-control', () => {
  it('renders bx-segmented-control with its defaults', async () => {
    const host = await mount('<bx-segmented-control></bx-segmented-control>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['name', 'size'],
  classes: ['bx-segmented-control--lg'],
});
