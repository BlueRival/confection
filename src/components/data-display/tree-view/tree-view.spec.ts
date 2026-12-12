import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './tree-view.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './tree-view.samples.ts';

describe('tree-view', () => {
  it('renders bx-tree-view with its defaults', async () => {
    const host = await mount('<bx-tree-view></bx-tree-view>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
