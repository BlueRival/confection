import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './breadcrumb-item.tsx';
import './breadcrumb.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './breadcrumb.samples.ts';

describe('breadcrumb', () => {
  it('renders bx-breadcrumb with its defaults', async () => {
    const host = await mount('<bx-breadcrumb></bx-breadcrumb>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
});
