import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './confidence-indicator.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './confidence-indicator.samples.ts';

const drawn = (host: HTMLElement) => ({
  words: textsOf(host, '[part="label"]')[0],
  filled: allInside(host, '[class*="segment--filled"]').length,
  total: allInside(host, '[part="segment"]').length,
});

describe('confidence-indicator', () => {
  it('says that the confidence is unknown with its defaults', async () => {
    const host = await mount('<cf-confidence-indicator></cf-confidence-indicator>');
    expect(drawn(host)).toEqual({ words: 'Unknown confidence', filled: 0, total: 3 });
  });

  it.each([
    ['low', 'Low confidence', 1],
    ['medium', 'Medium confidence', 2],
    ['high', 'High confidence', 3],
    ['certain', 'certain confidence', 0],
  ])('fills the segments of the level %s', async (level, words, filled) => {
    expect(drawn(await mountElement('cf-confidence-indicator', { level }))).toEqual({ words, filled, total: 3 });
  });

  it.each([
    [72, '72% confidence', '0.72'],
    [0, '0% confidence', '0'],
    [140, '100% confidence', '1'],
  ])('draws %s percent as a bar, and never past its ends', async (percent, words, share) => {
    const host = await mountElement('cf-confidence-indicator', { percent, level: 'low' });
    expect([drawn(host), inside(host, '[part="bar"]').style.getPropertyValue('--_share')]).toEqual([{ words, filled: 0, total: 0 }, share]);
  });

  it('takes the names of any number of levels, also from the attribute, and tells a screen reader what they are about', async () => {
    const host = await mount(
      '<cf-confidence-indicator levels="Remote, Unlikely, Even chance, Likely, Almost certain" level="Likely"></cf-confidence-indicator>',
    );
    expect(drawn(host)).toEqual({ words: 'LikelyConfidence: Likely', filled: 4, total: 5 });
    expect(textsOf(host, '[part="label"] [aria-hidden]')).toEqual(['Likely']);
  });

  it('fills none of your own levels for a name that is not among them, or for none', async () => {
    const levels = ['A', 'B'];
    const hosts = [await mountElement('cf-confidence-indicator', { levels, level: 'C' }), await mountElement('cf-confidence-indicator', { levels })];
    expect(hosts.map(drawn)).toEqual([
      { words: 'CConfidence: C', filled: 0, total: 2 },
      { words: 'Unknown', filled: 0, total: 2 },
    ]);
  });
});

// A percentage takes the place of a level.
checkContract(import.meta.dirname, samples, { settings: ['level'] });
