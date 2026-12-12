import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './unordered-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './unordered-list.samples.ts';

describe('unordered-list', () => {
  it('renders bx-unordered-list with its defaults', async () => {
    const host = await mount('<bx-unordered-list></bx-unordered-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
  classes: ['bx-unordered-list--spaced', 'bx-unordered-list__item'],
});
