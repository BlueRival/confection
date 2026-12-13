import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './link-list-item.tsx';
import './link-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './link-list.samples.ts';

describe('link-list', () => {
  it('renders bx-link-list with its defaults', async () => {
    const host = await mount('<bx-link-list></bx-link-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
});
