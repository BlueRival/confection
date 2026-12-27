import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './site-identifier.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { inside } from '../../../../spec-support/user.ts';
import { samples } from './site-identifier.samples.ts';

const nameOf = async (markup: string) => inside(await mount(markup), 'section').getAttribute('aria-label');

describe('site-identifier', () => {
  it('renders cf-site-identifier with its defaults', async () => {
    const host = await mount('<cf-site-identifier></cf-site-identifier>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('says its name in the words of the page, or the label it is given', async () => {
    expect(await nameOf('<cf-site-identifier></cf-site-identifier>')).toBe('Site identifier');
    expect(await nameOf('<cf-site-identifier label="Campus identifier"></cf-site-identifier>')).toBe('Campus identifier');
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-site-identifier__logo'],
});
