import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './skeleton-loader.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './skeleton-loader.samples.ts';

describe('skeleton-loader', () => {
  it('renders bx-skeleton-loader with its defaults', async () => {
    const host = await mount('<bx-skeleton-loader></bx-skeleton-loader>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['block', 'circle', 'content'],
  slots: [''],
  settings: ['label', 'loadedLabel', 'preset'],
  classes: ['bx-skeleton-loader__card', 'bx-skeleton-loader__layout--rows', 'bx-skeleton-loader__lines'],
});
