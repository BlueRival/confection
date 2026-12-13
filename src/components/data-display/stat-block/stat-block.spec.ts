import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './stat-block.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './stat-block.samples.ts';

describe('stat-block', () => {
  it('renders cf-stat-block with its defaults', async () => {
    const host = await mount('<cf-stat-block></cf-stat-block>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
});
