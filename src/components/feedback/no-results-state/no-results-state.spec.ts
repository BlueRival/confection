import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './no-results-state.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './no-results-state.samples.ts';

describe('no-results-state', () => {
  it('renders bx-no-results-state with its defaults', async () => {
    const host = await mount('<bx-no-results-state></bx-no-results-state>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['searched'],
  classes: ['bx-no-results-state__heading'],
});
