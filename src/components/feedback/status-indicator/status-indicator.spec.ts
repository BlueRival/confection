import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './status-indicator.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './status-indicator.samples.ts';

describe('status-indicator', () => {
  it('renders bx-status-indicator with its defaults', async () => {
    const host = await mount('<bx-status-indicator></bx-status-indicator>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['glyph'],
  classes: ['bx-status-indicator--maintenance'],
});
