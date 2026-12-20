import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import './bottom-navigation.tsx';
import { samples } from './bottom-navigation.samples.ts';

const ITEMS = [
  { label: 'Home', href: '#home', icon: 'home' },
  { label: 'Reports', href: '#reports', icon: 'chart', current: true },
];

describe('bottom-navigation', () => {
  it('renders cf-bottom-navigation with its defaults', async () => {
    const host = await mount('<cf-bottom-navigation></cf-bottom-navigation>');
    expect(inside(host, 'nav').getAttribute('aria-label')).toBe('Main');
  });

  it('shows each entry as a link with an icon and its name', async () => {
    const host = await mountElement('cf-bottom-navigation', { items: ITEMS });
    expect(
      allInside(host, 'li > a').map((link) => [link.getAttribute('href'), link.textContent, link.querySelectorAll('svg[aria-hidden="true"]').length]),
    ).toEqual([
      ['#home', 'Home', 1],
      ['#reports', 'Reports', 1],
    ]);
  });

  it('marks the link of the current page, also when another page becomes current', async () => {
    const host = await mountElement('cf-bottom-navigation', { items: ITEMS });
    expect(textsOf(host, '[aria-current="page"]')).toEqual(['Reports']);
    Reflect.set(host, 'items', [
      { ...ITEMS[0], current: true },
      { ...ITEMS[1], current: false },
    ]);
    await rendered();
    expect(textsOf(host, '[aria-current="page"]')).toEqual(['Home']);
  });
});

checkContract(import.meta.dirname, samples);
