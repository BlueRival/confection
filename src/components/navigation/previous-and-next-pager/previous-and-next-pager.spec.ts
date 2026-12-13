import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './previous-and-next-pager.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './previous-and-next-pager.samples.ts';

describe('previous-and-next-pager', () => {
  it('renders cf-previous-and-next-pager with its defaults', async () => {
    const host = await mount('<cf-previous-and-next-pager></cf-previous-and-next-pager>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
