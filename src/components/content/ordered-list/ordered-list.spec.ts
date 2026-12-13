import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './ordered-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './ordered-list.samples.ts';

describe('ordered-list', () => {
  it('renders cf-ordered-list with its defaults', async () => {
    const host = await mount('<cf-ordered-list></cf-ordered-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, { classes: ['cf-ordered-list__item'] });
