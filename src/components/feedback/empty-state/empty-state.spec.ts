import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './empty-state.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './empty-state.samples.ts';

describe('empty-state', () => {
  it('renders cf-empty-state with its defaults', async () => {
    const host = await mount('<cf-empty-state></cf-empty-state>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
