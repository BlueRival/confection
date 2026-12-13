import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './incident-communication.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './incident-communication.samples.ts';

describe('incident-communication', () => {
  it('renders cf-incident-communication with its defaults', async () => {
    const host = await mount('<cf-incident-communication></cf-incident-communication>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
