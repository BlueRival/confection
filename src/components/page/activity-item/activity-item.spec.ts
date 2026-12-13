import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './activity-item.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './activity-item.samples.ts';

describe('activity-item', () => {
  it('renders cf-activity-item with its defaults', async () => {
    const host = await mount('<cf-activity-item></cf-activity-item>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
