import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './confidence-indicator.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './confidence-indicator.samples.ts';

describe('confidence-indicator', () => {
  it('renders bx-confidence-indicator with its defaults', async () => {
    const host = await mount('<bx-confidence-indicator></bx-confidence-indicator>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
