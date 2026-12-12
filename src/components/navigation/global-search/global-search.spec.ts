import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './global-search.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './global-search.samples.ts';

describe('global-search', () => {
  it('renders bx-global-search with its defaults', async () => {
    const host = await mount('<bx-global-search></bx-global-search>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
