import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './scatter-plot.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { inside, press, send, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './scatter-plot.samples.ts';

describe('scatter-plot', () => {
  it('renders bx-scatter-plot with its defaults', async () => {
    const host = await mount('<bx-scatter-plot></bx-scatter-plot>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  const GROUPS = [{ key: 'a', label: 'Alpha' }, { key: 'b', label: 'Beta' }];
  const DATA = [{ id: '1', label: 'One', x: 10, y: 5, group: 'a' }, { id: '2', label: 'Two', x: 20, y: 9, group: 'b' }, { id: '3', label: 'Three', x: 30, y: 2, group: 'a' }];

  it('leaves a group that the legend hides out of the drawing, the table, and the reading, and ends the reading', async () => {
    const host = await mountElement('bx-scatter-plot', { groups: GROUPS, data: DATA, interactiveLegend: true });
    await press(inside(host, '[part="plot"]'), 'ArrowRight');
    const names = (): string[] => textsOf(host, 'tbody th');
    expect(names()).toEqual(['One', 'Two', 'Three']);
    await send(inside(host, 'bx-interactive-legend'), new CustomEvent('bx-series-toggle', { detail: { hidden: ['a'] } }));
    expect([names(), textsOf(host, '[aria-live="polite"]').join('')]).toEqual([['Two'], '']);
    await press(inside(host, '[part="plot"]'), 'End');
    expect(textsOf(host, '[part="tooltip"] .bx-chart-tooltip__value')).toEqual(['Two']);
  });

  it('says the note of a mark in its tooltip, its reading, and the table', async () => {
    const host = await mountElement('bx-scatter-plot', { groups: GROUPS, data: DATA, annotations: [{ id: '2', text: 'Moved in June' }] });
    await press(inside(host, '[part="plot"]'), ['ArrowRight', 'ArrowRight']);
    expect(textsOf(host, '[part="tooltip"] .bx-chart-tooltip__label').at(-1)).toBe('Moved in June');
    expect(textsOf(host, '[aria-live="polite"]').join('')).toContain('Moved in June');
    expect(textsOf(host, 'tbody tr td:last-child')).toEqual(['None', 'Moved in June', 'None']);
  });

  checkReading(samples);
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'format', 'size'],
  classes: [
    'bx-scatter-plot', 'bx-scatter-plot__active', 'bx-scatter-plot__mark--s4',
    'bx-scatter-plot__mark--s5', 'bx-scatter-plot__mark--s6', 'bx-scatter-plot__mark--s7', 'bx-scatter-plot__mark--s8',
  ],
});
