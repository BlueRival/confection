import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './status-strip.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, indexesOf, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './status-strip.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { textsOf } from '../../../../spec-support/user.ts';

describe('status-strip', () => {
  it('renders bx-status-strip with its defaults', async () => {
    const host = await mount('<bx-status-strip></bx-status-strip>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples, { atEnd: 'stays' });
});

describe('status-strip by a person', () => {
  const DATA = [{ date: '2026-10-01', status: 'operational', note: '' }, { date: '2026-10-02', status: 'outage', note: 'Database down' }, { date: '2026-10-03', status: 'unknown-word' }];

  it('reads each day with its status and note, an unknown status as "No data", and tells the page once for each move', async () => {
    const host = await mountElement('bx-status-strip', { data: DATA });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowLeft']);
    expect(texts).toEqual(['October 1, 2026: Operational', 'October 2, 2026: Outage. Database down', 'October 3, 2026: No data', 'October 2, 2026: Outage. Database down']);
    expect(indexesOf(told)).toEqual([0, 1, 2, 1]);
  });

  it('writes the table with one row for each day, in order, with the status and the note', async () => {
    const host = await mountElement('bx-status-strip', { data: DATA });
    expect(textsOf(host, 'tbody tr')).toEqual(['October 1, 2026OperationalNone', 'October 2, 2026OutageDatabase down', 'October 3, 2026No dataNone']);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'format', 'size', 'unit'],
  classes: ['bx-status-strip', 'bx-status-strip__active'],
});
