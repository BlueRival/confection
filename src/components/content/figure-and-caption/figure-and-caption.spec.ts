import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './figure-and-caption.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './figure-and-caption.samples.ts';

describe('figure-and-caption', () => {
  it('renders bx-figure-and-caption with its defaults', async () => {
    const host = await mount('<bx-figure-and-caption></bx-figure-and-caption>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
