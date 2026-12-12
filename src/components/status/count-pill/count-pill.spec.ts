import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './count-pill.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './count-pill.samples.ts';

describe('count-pill', () => {
  it('renders bx-count-pill with its defaults', async () => {
    const host = await mount('<bx-count-pill></bx-count-pill>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['tone'],
});
