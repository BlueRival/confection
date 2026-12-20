import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './page-header-block.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './page-header-block.samples.ts';

describe('page-header-block', () => {
  it('renders cf-page-header-block with its defaults', async () => {
    const host = await mount('<cf-page-header-block></cf-page-header-block>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('page header block behavior', () => {
  it('marks the link of the current page, and the links come from the setting before the content', async () => {
    const host = await mountElement(
      'cf-page-header-block',
      {
        site: 'Site',
        account: 'Ann',
        current: 'Reports',
        links: [
          { label: 'Home', href: '#h' },
          { label: 'Reports', href: '#r' },
        ],
      },
      '<a href="#ignored">Ignored</a>',
    );
    expect([textsOf(host, '[part="link"]'), allInside(host, '[part="link"]').map((link) => link.getAttribute('aria-current'))]).toEqual([
      ['Home', 'Reports'],
      [null, 'page'],
    ]);
  });

  it('draws the navigation only when there are links or content', async () => {
    const bare = await mountElement('cf-page-header-block', { site: 'Site' });
    const slotted = await mountElement('cf-page-header-block', { site: 'Site' }, '<a href="#a">A</a>');
    expect([bare.shadowRoot?.querySelector('[part="nav"]'), slotted.shadowRoot?.querySelector('[part="nav"] slot') !== null]).toEqual([null, true]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
});
