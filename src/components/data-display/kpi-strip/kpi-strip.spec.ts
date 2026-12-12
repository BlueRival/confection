import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './kpi-strip.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './kpi-strip.samples.ts';

describe('kpi-strip', () => {
  it('renders bx-kpi-strip with its defaults', async () => {
    const host = await mount('<bx-kpi-strip></bx-kpi-strip>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
