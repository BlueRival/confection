import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './section-landing-card.tsx';
import './section-landing-group.tsx';
import './section-landing-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './section-landing-page.samples.ts';

describe('section-landing-page', () => {
  it('renders cf-section-landing-page with its defaults', async () => {
    const host = await mount('<cf-section-landing-page></cf-section-landing-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('section landing page behavior', () => {
  it('draws the cards from the setting before the child tags, and a card without a link has no address', async () => {
    const host = await mountElement(
      'cf-section-landing-page',
      {
        heading: 'Section',
        cards: [
          { heading: 'One', href: '#one', meta: '3 pages', description: 'First' },
          { heading: 'Two', href: '', meta: '', description: '' },
        ],
      },
      '<cf-section-landing-card heading="Ignored" href="#x"></cf-section-landing-card>',
    );
    expect([
      textsOf(host, '[part="card-link"]'),
      allInside(host, '[part="card-link"]').map((link) => link.getAttribute('href')),
      textsOf(host, '[part="card-count"]'),
    ]).toEqual([['One', 'Two'], ['#one', null], ['3 pages']]);
  });

  it('draws the groups setting before cards and tags', async () => {
    const host = await mountElement('cf-section-landing-page', {
      heading: 'Section',
      groups: [{ heading: 'Setting group', cards: [{ heading: 'In group', href: '#g', meta: '', description: '' }] }],
      cards: [{ heading: 'Loose', href: '#l', meta: '', description: '' }],
    });
    expect([textsOf(host, '[part="group-title"]'), textsOf(host, '[part="card-link"]')]).toEqual([['Setting group'], ['In group']]);
  });

  it('draws groups from the child tags with their cards a level lower, and draws again when a card changes', async () => {
    const host = await mountElement(
      'cf-section-landing-page',
      { heading: 'Section' },
      '<cf-section-landing-group heading="Group A"><cf-section-landing-card heading="Card A" href="#a"></cf-section-landing-card></cf-section-landing-group>',
    );
    expect([
      textsOf(host, '[part="group-title"]'),
      inside(host, '[part="group-title"]').localName,
      inside(host, '[part="card-title"]').localName,
    ]).toEqual([['Group A'], 'h2', 'h3']);
    host.querySelector('cf-section-landing-card')?.setAttribute('heading', 'Card B');
    await rendered();
    await rendered();
    expect(textsOf(host, '[part="card-link"]')).toEqual(['Card B']);
    expect(inside(await mountElement('cf-section-landing-page', { heading: 'Empty' }), '[part="base"]')).not.toBeNull();
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
});
