import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './draft-marker.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './draft-marker.samples.ts';

describe('draft-marker', () => {
  it('renders bx-draft-marker with its defaults', async () => {
    const host = await mount('<bx-draft-marker></bx-draft-marker>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
});
