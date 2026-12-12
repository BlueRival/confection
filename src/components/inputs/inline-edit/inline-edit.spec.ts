import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './inline-edit.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './inline-edit.samples.ts';

describe('inline-edit', () => {
  it('renders bx-inline-edit with its defaults', async () => {
    const host = await mount('<bx-inline-edit></bx-inline-edit>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['error', 'headingLevel', 'note', 'saving', 'variant'],
});
