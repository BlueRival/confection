import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './ordered-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './ordered-list.samples.ts';

describe('ordered-list', () => {
  it('renders bx-ordered-list with its defaults', async () => {
    const host = await mount('<bx-ordered-list></bx-ordered-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
  classes: ['bx-ordered-list--plain', 'bx-ordered-list__item'],
});
