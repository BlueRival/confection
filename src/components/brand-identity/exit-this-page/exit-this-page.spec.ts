import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './exit-this-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './exit-this-page.samples.ts';

describe('exit-this-page', () => {
  it('renders bx-exit-this-page with its defaults', async () => {
    const host = await mount('<bx-exit-this-page></bx-exit-this-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
