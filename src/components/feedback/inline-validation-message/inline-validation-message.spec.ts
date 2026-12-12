import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './inline-validation-message.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './inline-validation-message.samples.ts';

describe('inline-validation-message', () => {
  it('renders bx-inline-validation-message with its defaults', async () => {
    const host = await mount('<bx-inline-validation-message></bx-inline-validation-message>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
});
