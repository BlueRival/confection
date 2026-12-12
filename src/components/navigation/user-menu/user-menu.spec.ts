import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './user-menu.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './user-menu.samples.ts';

describe('user-menu', () => {
  it('renders bx-user-menu with its defaults', async () => {
    const host = await mount('<bx-user-menu></bx-user-menu>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
