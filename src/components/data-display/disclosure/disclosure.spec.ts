import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './disclosure.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './disclosure.samples.ts';

describe('disclosure', () => {
  it('renders bx-disclosure with its defaults', async () => {
    const host = await mount('<bx-disclosure></bx-disclosure>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['open'],
});
