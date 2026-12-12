import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './drawer.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './drawer.samples.ts';

describe('drawer', () => {
  it('renders bx-drawer with its defaults', async () => {
    const host = await mount('<bx-drawer></bx-drawer>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['persistent'],
});
