import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './restricted-access-notice.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './restricted-access-notice.samples.ts';

describe('restricted-access-notice', () => {
  it('renders bx-restricted-access-notice with its defaults', async () => {
    const host = await mount('<bx-restricted-access-notice></bx-restricted-access-notice>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('shows the source link, the access line and the contact only when they are set, and the extra content only when there is some', async () => {
    const bare = await mountElement('bx-restricted-access-notice', { label: 'Records', statement: 'Do not copy.' });
    expect(['.bx-restricted-access-notice__source', '.bx-restricted-access-notice__contact', '[part="extra"]'].map((one) => allInside(bare, one).length)).toEqual([0, 0, 0]);
    const full = await mountElement('bx-restricted-access-notice', { label: 'Records', statement: 'Do not copy.', sourceText: 'Read the policy', sourceHref: '#policy', request: true, contact: 'the records team' }, '<p>Extra</p>');
    expect(textsOf(full, '.bx-restricted-access-notice__contact')).toEqual(['To ask for access, read who can get access. Questions go to the records team.']);
    expect(inside(full, '.bx-restricted-access-notice__source a').getAttribute('href')).toBe('#policy');
    expect(allInside(full, '[part="extra"]')).toHaveLength(1);
    const plain = await mountElement('bx-restricted-access-notice', { sourceText: 'Read the policy' });
    expect(allInside(plain, '.bx-restricted-access-notice__source a')).toHaveLength(0);
    expect(textsOf(plain, '.bx-restricted-access-notice__source')).toEqual(['Read the policy']);
  });

  it('draws the document and marker variants in their own form, the export as a section, and an unknown variant as a page', async () => {
    const forms = async (variant: string): Promise<string[]> => {
      const host = await mountElement('bx-restricted-access-notice', { variant, label: 'Records', statement: 'Do not copy.' });
      return allInside(host, '[part="base"], [part="marker"]').map((one) => one.className);
    };
    expect(await forms('document')).toEqual(['bx-restricted-access-notice bx-restricted-access-notice--document']);
    expect(await forms('marker')).toEqual(['bx-restricted-access-notice__marker']);
    expect(await forms('export')).toEqual(['bx-restricted-access-notice bx-restricted-access-notice--section']);
    expect(await forms('nonsense')).toEqual(['bx-restricted-access-notice bx-restricted-access-notice--page']);
    const marker = await mountElement('bx-restricted-access-notice', { variant: 'marker' });
    expect(textsOf(marker, '[part="marker"]')).toEqual(['Restricted']);
  });

});

checkContract(import.meta.dirname, samples, {
  parts: ['marker'],
  settings: ['variant'],
  classes: [
    'bx-restricted-access-notice--document', 'bx-restricted-access-notice__document-label', 'bx-restricted-access-notice__marker',
    'bx-restricted-access-notice__marker-icon',
  ],
});
