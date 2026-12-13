import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './key-insight-box.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './key-insight-box.samples.ts';

describe('key-insight-box', () => {
  it('renders cf-key-insight-box with its defaults', async () => {
    const host = await mount('<cf-key-insight-box></cf-key-insight-box>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
