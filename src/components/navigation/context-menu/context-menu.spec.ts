import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './context-menu.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './context-menu.samples.ts';

describe('context-menu', () => {
  it('renders bx-context-menu with its defaults', async () => {
    const host = await mount('<bx-context-menu></bx-context-menu>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
