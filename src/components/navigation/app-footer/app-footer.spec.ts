import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './app-footer.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './app-footer.samples.ts';

describe('app-footer', () => {
  it('renders bx-app-footer with its defaults', async () => {
    const host = await mount('<bx-app-footer></bx-app-footer>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: ['logo'],
  settings: ['variant'],
  classes: ['bx-app-footer__logo'],
});
