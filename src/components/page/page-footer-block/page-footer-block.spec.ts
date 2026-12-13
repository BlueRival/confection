import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './page-footer-block.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './page-footer-block.samples.ts';

describe('page-footer-block', () => {
  it('renders cf-page-footer-block with its defaults', async () => {
    const host = await mount('<cf-page-footer-block></cf-page-footer-block>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['account'],
});
