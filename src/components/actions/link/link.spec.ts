import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './link.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './link.samples.ts';

describe('link', () => {
  it('renders bx-link with its defaults', async () => {
    const host = await mount('<bx-link></bx-link>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
  classes: ['bx-link--on-brand', 'bx-link--subtle'],
});
