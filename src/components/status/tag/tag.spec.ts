import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './tag.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './tag.samples.ts';

describe('tag', () => {
  it('renders bx-tag with its defaults', async () => {
    const host = await mount('<bx-tag></bx-tag>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
});
