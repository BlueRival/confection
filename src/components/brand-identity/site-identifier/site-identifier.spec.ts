import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './site-identifier.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './site-identifier.samples.ts';

describe('site-identifier', () => {
  it('renders bx-site-identifier with its defaults', async () => {
    const host = await mount('<bx-site-identifier></bx-site-identifier>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-site-identifier__logo'],
});
