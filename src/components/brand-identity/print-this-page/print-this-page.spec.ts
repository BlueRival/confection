import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './print-this-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './print-this-page.samples.ts';

describe('print-this-page', () => {
  it('renders bx-print-this-page with its defaults', async () => {
    const host = await mount('<bx-print-this-page></bx-print-this-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
