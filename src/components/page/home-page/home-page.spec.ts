import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './home-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './home-page.samples.ts';

describe('home-page', () => {
  it('renders bx-home-page with its defaults', async () => {
    const host = await mount('<bx-home-page></bx-home-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
