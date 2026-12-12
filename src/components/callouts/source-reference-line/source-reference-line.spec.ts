import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './source-reference-line.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './source-reference-line.samples.ts';

describe('source-reference-line', () => {
  it('renders bx-source-reference-line with its defaults', async () => {
    const host = await mount('<bx-source-reference-line></bx-source-reference-line>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
