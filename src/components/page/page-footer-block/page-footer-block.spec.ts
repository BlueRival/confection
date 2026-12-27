import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './page-footer-block.tsx';
import '../../navigation/site-identifier/site-identifier.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { inside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './page-footer-block.samples.ts';

// The links of the site identifier inside, by their text.
const labelsWith = async (settings: Parameters<typeof mountElement>[1]): Promise<string[]> =>
  textsOf(inside(await mountElement('cf-page-footer-block', settings), 'cf-site-identifier'), '.cf-site-identifier__link');

describe('page-footer-block', () => {
  it('renders cf-page-footer-block with its defaults', async () => {
    const host = await mount('<cf-page-footer-block></cf-page-footer-block>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('gives the site identifier the standard links, or the links of the page', async () => {
    expect(await labelsWith({})).toEqual(['Accessibility', 'Privacy', 'Terms', 'Contact']);
    expect(await labelsWith({ metaLinks: [{ label: 'Terms of use', href: '/terms-of-use' }] })).toEqual(['Terms of use']);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['account'],
});
