import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './error-state.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './error-state.samples.ts';

describe('error-state', () => {
  it('renders bx-error-state with its defaults', async () => {
    const host = await mount('<bx-error-state></bx-error-state>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['statusHref', 'variant'],
});
