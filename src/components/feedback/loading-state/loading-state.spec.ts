import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './loading-state.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './loading-state.samples.ts';

describe('loading-state', () => {
  it('renders bx-loading-state with its defaults', async () => {
    const host = await mount('<bx-loading-state></bx-loading-state>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['shape'],
});
