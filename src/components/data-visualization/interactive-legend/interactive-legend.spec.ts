import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './interactive-legend.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './interactive-legend.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';

describe('interactive-legend', () => {
  it('renders cf-interactive-legend with its defaults', async () => {
    const host = await mount('<cf-interactive-legend></cf-interactive-legend>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const ITEMS = [
  { key: 'a', label: 'North' },
  { key: 'b', label: 'South' },
  { key: 'c', label: 'Total', tone: 'neutral', shape: 'line', slot: 12 },
];
const pressed = (host: HTMLElement): (string | null)[] => allInside(host, '[part="item"]').map((one) => one.getAttribute('aria-pressed'));

describe('how a person switches series', () => {
  it('switches a series off and on, tells the page, and says how many show', async () => {
    const host = await mountElement('cf-interactive-legend', { items: ITEMS });
    const toggles = heard(host, 'cf-series-toggle');
    const south = present(allInside(host, '[part="item"]')[1]);
    await click(south);
    expect([pressed(host), textsOf(host, '[role="status"]')]).toEqual([['true', 'false', 'true'], ['South hidden. 2 of 3 series showing.']]);
    await click(south);
    expect([pressed(host), textsOf(host, '[role="status"]')]).toEqual([['true', 'true', 'true'], ['South shown. 3 of 3 series showing.']]);
    expect(toggles).toEqual([
      { key: 'b', visible: false, hidden: ['b'] },
      { key: 'b', visible: true, hidden: [] },
    ]);
  });

  it('keeps the last series on and says why', async () => {
    const host = await mountElement('cf-interactive-legend', { items: ITEMS, hidden: ['b', 'c'] });
    const toggles = heard(host, 'cf-series-toggle');
    const north = present(allInside(host, '[part="item"]')[0]);
    expect(north.getAttribute('aria-disabled')).toBe('true');
    await click(north);
    expect([pressed(host)[0], toggles, textsOf(host, '[role="status"]')]).toEqual([
      'true',
      [],
      ['North stays on. A chart needs at least 1 series showing.'],
    ]);
  });

  it('shows every series again, and offers that only while one is off', async () => {
    const host = await mountElement('cf-interactive-legend', { items: ITEMS, hidden: ['a'] });
    const toggles = heard(host, 'cf-series-toggle');
    await click(inside(host, '[part="reset"]'));
    expect([pressed(host), toggles]).toEqual([['true', 'true', 'true'], [{ key: null, visible: true, hidden: [] }]]);
    expect([textsOf(host, '[role="status"]'), allInside(host, '[part="reset"]')]).toEqual([['All 3 series showing.'], []]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['minVisible'],
  classes: [
    'cf-interactive-legend__swatch--5',
    'cf-interactive-legend__swatch--6',
    'cf-interactive-legend__swatch--7',
    'cf-interactive-legend__swatch--8',
  ],
});
