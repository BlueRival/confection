import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './app-header.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './app-header.samples.ts';

describe('app-header', () => {
  it('renders bx-app-header with its defaults', async () => {
    const host = await mount('<bx-app-header></bx-app-header>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
  classes: ['bx-app-header__action'],
});
