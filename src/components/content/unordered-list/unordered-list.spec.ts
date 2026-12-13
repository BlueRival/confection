import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './unordered-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './unordered-list.samples.ts';

describe('unordered-list', () => {
  it('renders cf-unordered-list with its defaults', async () => {
    const host = await mount('<cf-unordered-list></cf-unordered-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, { classes: ['cf-unordered-list__item'] });
