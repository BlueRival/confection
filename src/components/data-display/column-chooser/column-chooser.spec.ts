import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './column-chooser.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './column-chooser.samples.ts';

describe('column-chooser', () => {
  it('renders bx-column-chooser with its defaults', async () => {
    const host = await mount('<bx-column-chooser></bx-column-chooser>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
