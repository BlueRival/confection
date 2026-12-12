import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './textarea.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './textarea.samples.ts';

describe('textarea', () => {
  it('renders bx-textarea with its defaults', async () => {
    const host = await mount('<bx-textarea></bx-textarea>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['characterCount', 'optional', 'value'],
  classes: ['bx-textarea__count--over'],
});
