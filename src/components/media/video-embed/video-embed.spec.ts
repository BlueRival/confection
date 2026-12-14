import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './video-embed.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './video-embed.samples.ts';

describe('video-embed', () => {
  it('renders cf-video-embed with its defaults', async () => {
    const host = await mount('<cf-video-embed></cf-video-embed>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('shows a poster with the duration until the page puts its player between the tags', async () => {
    const empty = await mountElement('cf-video-embed', { duration: '2:40' });
    expect([textsOf(empty, '[part="duration"]'), allInside(empty, 'slot')]).toEqual([['2:40'], []]);
    const playing = await mountElement('cf-video-embed', { duration: '2:40' }, '<video></video>');
    expect([allInside(playing, '[part="poster"]'), allInside(playing, '[part="frame"] slot').length]).toEqual([[], 1]);
  });

  it('draws the heading at its level, and the link to the transcript only when the link has a text', async () => {
    const host = await mountElement('cf-video-embed', { heading: 'Tour', headingLevel: 2, transcript: 'Read it', transcriptHref: '/tour' });
    expect([textsOf(host, 'h2'), inside(host, 'a').getAttribute('href'), textsOf(host, 'a')]).toEqual([['Tour'], '/tour', ['Read it']]);
    expect(allInside(await mountElement('cf-video-embed', { transcriptHref: '/tour' }), 'a')).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
  classes: ['cf-video-embed__player'],
});
