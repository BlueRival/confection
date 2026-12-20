import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './breadcrumb-item.tsx';
import './breadcrumb.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { inside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './breadcrumb.samples.ts';

describe('breadcrumb', () => {
  it('renders cf-breadcrumb with its defaults', async () => {
    const host = await mount('<cf-breadcrumb></cf-breadcrumb>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('breadcrumb behavior', () => {
  it('marks the last level as the current page, links the others, and offers a link back to the parent', async () => {
    const host = await mountElement('cf-breadcrumb', { trail: [{ text: 'Home', href: '/' }, { text: 'Guides', href: '/g' }, { text: 'Rules' }] });
    expect([
      textsOf(host, '[part="link"]'),
      textsOf(host, '[part="current"]'),
      inside(host, '[part="current"]').getAttribute('aria-current'),
      textsOf(host, '[part="back"]'),
      inside(host, '[part="back"]').getAttribute('href'),
    ]).toEqual([['Home', 'Guides'], ['Rules'], 'page', ['Back to Guides'], '/g']);
  });

  it('reads the child tags, draws again when one changes, and has no back link for one level', async () => {
    const host = await mountElement(
      'cf-breadcrumb',
      {},
      '<cf-breadcrumb-item href="/">Home</cf-breadcrumb-item><cf-breadcrumb-item>Now</cf-breadcrumb-item>',
    );
    expect([textsOf(host, '[part="item"]'), textsOf(host, '[part="back"]')]).toEqual([['Home', 'Now'], ['Back to Home']]);
    host.querySelector('cf-breadcrumb-item')?.setAttribute('href', '/home');
    await rendered();
    await rendered();
    expect(inside(host, '[part="back"]').getAttribute('href')).toBe('/home');
    const single = await mountElement('cf-breadcrumb', { trail: [{ text: 'Only' }] });
    expect(single.shadowRoot?.querySelector('[part="back"]')).toBeNull();
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
});
