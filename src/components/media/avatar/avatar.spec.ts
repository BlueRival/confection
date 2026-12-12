import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './avatar.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './avatar.samples.ts';

describe('avatar', () => {
  it('renders bx-avatar with its defaults', async () => {
    const host = await mount('<bx-avatar></bx-avatar>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['size'],
  classes: ['bx-avatar__image'],
});
