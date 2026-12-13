import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './status-card.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './status-card.samples.ts';

describe('status-card', () => {
  it('renders cf-status-card with its defaults', async () => {
    const host = await mount('<cf-status-card></cf-status-card>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
