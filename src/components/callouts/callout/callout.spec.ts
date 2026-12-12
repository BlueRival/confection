import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './callout.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './callout.samples.ts';

describe('callout', () => {
  it('renders bx-callout with its defaults', async () => {
    const host = await mount('<bx-callout></bx-callout>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
  classes: ['bx-callout--brand'],
});
