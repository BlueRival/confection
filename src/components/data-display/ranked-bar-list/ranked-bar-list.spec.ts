import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './ranked-bar-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './ranked-bar-list.samples.ts';

describe('ranked-bar-list', () => {
  it('renders cf-ranked-bar-list with its defaults', async () => {
    const host = await mount('<cf-ranked-bar-list></cf-ranked-bar-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
