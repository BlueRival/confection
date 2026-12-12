import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './detail-panel.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './detail-panel.samples.ts';

describe('detail-panel', () => {
  it('renders bx-detail-panel with its defaults', async () => {
    const host = await mount('<bx-detail-panel></bx-detail-panel>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
