import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './page-header-block.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './page-header-block.samples.ts';

describe('page-header-block', () => {
  it('renders bx-page-header-block with its defaults', async () => {
    const host = await mount('<bx-page-header-block></bx-page-header-block>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
});
