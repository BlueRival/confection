import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './page-header.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './page-header.samples.ts';

describe('page-header', () => {
  it('renders cf-page-header with its defaults', async () => {
    const host = await mount('<cf-page-header></cf-page-header>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
