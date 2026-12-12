import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './activity-item.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './activity-item.samples.ts';

describe('activity-item', () => {
  it('renders bx-activity-item with its defaults', async () => {
    const host = await mount('<bx-activity-item></bx-activity-item>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
