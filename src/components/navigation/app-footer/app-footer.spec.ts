import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './app-footer.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside } from '../../../../spec-support/user.ts';
import { samples } from './app-footer.samples.ts';

describe('app-footer', () => {
  it('renders cf-app-footer with its defaults', async () => {
    const host = await mount('<cf-app-footer></cf-app-footer>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('has a place for a logo only when the page gives one', async () => {
    const places = async (html: string): Promise<number> =>
      allInside(await mountElement('cf-app-footer', { accountName: 'Parks' }, html), 'slot[name="logo"]').length;
    expect([await places(''), await places('<img slot="logo" alt="Parks">')]).toEqual([0, 1]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: ['logo'],
  classes: ['cf-app-footer__logo'],
});
