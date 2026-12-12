import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './character-count.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './character-count.samples.ts';

describe('character-count', () => {
  it('renders bx-character-count with its defaults', async () => {
    const host = await mount('<bx-character-count></bx-character-count>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['for'],
  classes: ['bx-character-count--over'],
});
