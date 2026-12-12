import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './key-value-list-row.tsx';
import './key-value-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './key-value-list.samples.ts';

describe('key-value-list', () => {
  it('renders bx-key-value-list with its defaults', async () => {
    const host = await mount('<bx-key-value-list></bx-key-value-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
  settings: ['skeletonRows'],
});
