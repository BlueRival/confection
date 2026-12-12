import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './roadmap-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './roadmap-chart.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { textsOf } from '../../../../spec-support/user.ts';

describe('roadmap-chart', () => {
  it('renders bx-roadmap-chart with its defaults', async () => {
    const host = await mount('<bx-roadmap-chart></bx-roadmap-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('roadmap-chart by a person', () => {
  const LANES = [{ key: 'l', label: 'Lane' }];
  const ITEMS = [{ id: 'i1', label: 'First', lane: 'l', start: '2026-Q3', end: '2026-Q4', status: 'done' }, { id: 'i2', label: 'Second', lane: 'l', start: '2027-Q1', end: '2027-Q1' }];

  it('reads each initiative with its lane, status and quarters, a missing status as Planned, and tells the page once for each move', async () => {
    const host = await mountElement('bx-roadmap-chart', { lanes: LANES, initiatives: ITEMS });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowLeft']);
    expect(texts).toEqual(['First, Lane: Done, Q3 2026 to Q4 2026', 'Second, Lane: Planned, Q1 2027', 'First, Lane: Done, Q3 2026 to Q4 2026']);
    expect(told.map((t) => Reflect.get(t as object, 'id'))).toEqual(['i1', 'i2', 'i1']);
  });

  it('writes the table with one row for each initiative, and shows its own empty state with none', async () => {
    const host = await mountElement('bx-roadmap-chart', { lanes: LANES, initiatives: ITEMS });
    expect(textsOf(host, 'tbody tr')).toEqual(['FirstLaneQ3 2026Q4 2026Done', 'SecondLaneQ1 2027Q1 2027Planned']);
    const empty = await mountElement('bx-roadmap-chart', { lanes: LANES, initiatives: [], emptyHeading: 'Nothing planned' });
    expect(Reflect.get(empty.shadowRoot?.querySelector('bx-chart-empty-state') as object, 'heading')).toBe('Nothing planned');
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'format', 'size', 'unit'],
  classes: [
    'bx-roadmap-chart', 'bx-roadmap-chart__bar--active', 'bx-roadmap-chart__lane-band',
    'bx-roadmap-chart__lane-label--band', 'bx-roadmap-chart__name--outside', 'bx-roadmap-chart__status--outside',
  ],
});
