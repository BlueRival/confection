import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './delta-indicator.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './delta-indicator.samples.ts';

describe('delta-indicator', () => {
  it('renders cf-delta-indicator with its defaults', async () => {
    const host = await mount('<cf-delta-indicator></cf-delta-indicator>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
