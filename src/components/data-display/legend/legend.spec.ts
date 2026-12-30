import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './legend.tsx';
import './legend-item.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './legend.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';

describe('legend', () => {
  it('renders cf-legend with its defaults', async () => {
    const host = await mount('<cf-legend></cf-legend>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('is one list without a frame or a heading when it has neither, and takes the shape and the icon of an entry', async () => {
    const items = [
      { label: 'Plan' },
      { label: 'Alerts', shape: 'triangle' },
      { label: 'Budget', tone: 'neutral', shape: 'line' },
      { label: 'People', icon: 'person' },
    ];
    const host = await mountElement('cf-legend', { items, shape: 'dot' });
    expect([allInside(host, '[part="frame"]').length, allInside(host, 'ul').length, allInside(host, 'button').length]).toEqual([0, 1, 0]);
    expect(allInside(host, '[part="swatch"]').map((one) => one.className)).toEqual([
      'cf-legend__swatch cf-legend__swatch--1 cf-legend__swatch--dot',
      'cf-legend__swatch cf-legend__swatch--2 cf-legend__swatch--triangle',
      'cf-legend__swatch cf-legend__swatch--neutral cf-legend__swatch--line',
      'cf-legend__swatch cf-legend__swatch--4 cf-legend__swatch--icon',
    ]);
    expect(allInside(host, '[part="swatch"] svg')).toHaveLength(1);
  });

  it('puts the entries of each section in a list of their own, named by the title of the section, in the order the sections first appear', async () => {
    const items = [
      { label: 'Service', section: 'Shapes', symbol: 'node' },
      { label: 'Data', section: 'Lines', symbol: 'connector' },
      { label: 'Queue', section: 'Shapes', symbol: 'node', shape: 'tube' },
    ];
    const host = await mountElement('cf-legend', { items, heading: 'Legend' });
    expect([textsOf(host, '[part="heading"]'), textsOf(host, '[part="title"]')]).toEqual([['Legend'], ['Shapes', 'Lines']]);
    const lists = allInside(host, 'ul');
    expect(lists.map((list) => textsOf(list, '.cf-legend__label'))).toEqual([['Service', 'Queue'], ['Data']]);
    expect(lists.map((list) => list.getAttribute('aria-labelledby'))).toEqual(allInside(host, '[part="title"]').map((title) => title.id));
  });
});

const ITEMS = [
  { key: 'a', label: 'North' },
  { key: 'b', label: 'South' },
  { key: 'c', label: 'Total', tone: 'neutral', shape: 'line', slot: 12 },
];
const pressed = (host: HTMLElement): (string | null)[] => allInside(host, '[part="button"]').map((one) => one.getAttribute('aria-pressed'));

describe('how a person switches series in a legend with entries to press', () => {
  it('switches a series off and on, tells the page, and says how many show', async () => {
    const host = await mountElement('cf-legend', { items: ITEMS, interactive: true });
    const toggles = heard(host, 'cf-series-toggle');
    const south = present(allInside(host, '[part="button"]')[1]);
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
    const host = await mountElement('cf-legend', { items: ITEMS, interactive: true, hidden: ['b', 'c'] });
    const toggles = heard(host, 'cf-series-toggle');
    const north = present(allInside(host, '[part="button"]')[0]);
    expect(north.getAttribute('aria-disabled')).toBe('true');
    await click(north);
    expect([pressed(host)[0], toggles, textsOf(host, '[role="status"]')]).toEqual([
      'true',
      [],
      ['North stays on. A chart needs at least 1 series showing.'],
    ]);
  });

  it('shows every series again, and offers that only while one is off', async () => {
    const host = await mountElement('cf-legend', { items: ITEMS, interactive: true, hidden: ['a'] });
    const toggles = heard(host, 'cf-series-toggle');
    await click(inside(host, '[part="reset"]'));
    expect([pressed(host), toggles]).toEqual([['true', 'true', 'true'], [{ key: null, visible: true, hidden: [] }]]);
    expect([textsOf(host, '[role="status"]'), allInside(host, '[part="reset"]')]).toEqual([['All 3 series showing.'], []]);
  });

  it('has no button and no status line without the setting, and uses the label of an entry that has no key', async () => {
    expect(allInside(await mountElement('cf-legend', { items: ITEMS, hidden: ['a'] }), 'button, [role="status"]')).toEqual([]);
    const host = await mountElement('cf-legend', { items: [{ label: 'North' }, { label: 'South' }], interactive: true });
    const toggles = heard(host, 'cf-series-toggle');
    await click(present(allInside(host, '[part="button"]')[0]));
    expect(toggles).toEqual([{ key: 'North', visible: false, hidden: ['North'] }]);
  });
});

const legend = (items: string, settings = ''): Promise<HTMLElement> => mount(`<cf-legend ${settings}>${items}</cf-legend>`);
const item = (settings: string): string => `<cf-legend-item label="Meaning" ${settings}></cf-legend-item>`;

describe('a legend with entries between its tags', () => {
  it('is a list with a heading and one entry for each tag, after the entries of the setting', async () => {
    const host = await legend(item('') + item('symbol="step"'), 'heading="Legend"');
    expect(textsOf(host, '.cf-legend__label')).toEqual(['Meaning', 'Meaning']);
    expect(inside(host, 'ul').getAttribute('aria-labelledby')).toBe(inside(host, '[part="heading"]').id);
    expect(allInside(await legend(item('')), '[part="heading"]')).toEqual([]);
  });

  it('draws the symbol with the look of what it explains', async () => {
    const host = await legend(
      item('symbol="node" shape="cylinder" color="3"') +
        item('symbol="connector" line="dashed"') +
        item('symbol="group" border="dashed"') +
        item('symbol="step"') +
        item('color="2" shape="dot"'),
    );
    const wanted = [
      '.cf-diagram-node--cylinder.cf-diagram-node--colored',
      '.cf-connector--dashed',
      '.cf-diagram-group--dashed',
      'circle',
      '.cf-legend__swatch--2.cf-legend__swatch--dot',
    ];
    expect(wanted.map((look) => allInside(host, look).length)).toEqual([1, 1, 1, 1, 1]);
  });

  it('gives a connector its arrowheads', async () => {
    const host = await legend(['end', 'start', 'both', 'none'].map((arrows) => item(`symbol="connector" arrows="${arrows}"`)).join(''));
    const ends = allInside(host, '.cf-connector__line').map((line) => [line.hasAttribute('marker-start'), line.hasAttribute('marker-end')]);
    expect(ends).toEqual([
      [false, true],
      [true, false],
      [true, true],
      [false, false],
    ]);
  });

  it('draws again when an entry changes', async () => {
    const host = await legend(item(''));
    host.firstElementChild?.setAttribute('label', 'Service');
    await vi.waitFor(() => expect(textsOf(host, '.cf-legend__label')).toEqual(['Service']));
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
  settings: ['minVisible'],
  classes: [
    'cf-legend__swatch--5',
    'cf-legend__swatch--6',
    'cf-legend__swatch--7',
    'cf-legend__swatch--8',
    'cf-legend__swatch--severity-low',
    'cf-legend__swatch--severity-medium',
  ],
});
