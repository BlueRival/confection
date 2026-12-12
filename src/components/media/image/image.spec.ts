import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './image.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './image.samples.ts';

describe('image', () => {
  it('renders bx-image with its defaults', async () => {
    const host = await mount('<bx-image></bx-image>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['corners', 'ratio'],
  classes: ['bx-image--1x1', 'bx-image--3x2', 'bx-image__img'],
});
