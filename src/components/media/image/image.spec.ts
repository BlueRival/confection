import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './image.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './image.samples.ts';

describe('image', () => {
  it('renders cf-image with its defaults', async () => {
    const host = await mount('<cf-image></cf-image>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, { classes: ['cf-image__img'] });
