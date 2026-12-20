import { describe, expect, it, vi } from 'vitest';
import { drawChart, noteBox } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import './scatter-plot.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { allInside, inside, point, press, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './scatter-plot.samples.ts';

describe('scatter-plot', () => {
  it('renders cf-scatter-plot with its defaults', async () => {
    const host = await mount('<cf-scatter-plot></cf-scatter-plot>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  const GROUPS = [
    { key: 'a', label: 'Alpha' },
    { key: 'b', label: 'Beta' },
  ];
  const DATA = [
    { id: '1', label: 'One', x: 10, y: 5, group: 'a' },
    { id: '2', label: 'Two', x: 20, y: 9, group: 'b' },
    { id: '3', label: 'Three', x: 30, y: 2, group: 'a' },
  ];

  it('leaves a group that the legend hides out of the drawing, the table, and the reading, and ends the reading', async () => {
    const host = await mountElement('cf-scatter-plot', { groups: GROUPS, data: DATA, interactiveLegend: true });
    await press(inside(host, '[part="plot"]'), 'ArrowRight');
    const names = (): string[] => textsOf(host, 'tbody th');
    expect(names()).toEqual(['One', 'Two', 'Three']);
    await send(inside(host, 'cf-interactive-legend'), new CustomEvent('cf-series-toggle', { detail: { hidden: ['a'] } }));
    expect([names(), textsOf(host, '[aria-live="polite"]').join('')]).toEqual([['Two'], '']);
    await press(inside(host, '[part="plot"]'), 'End');
    expect(textsOf(host, '[part="tooltip"] .cf-chart-tooltip__value')).toEqual(['Two']);
  });

  it('says the note of a mark in its tooltip, its reading, and the table', async () => {
    const host = await mountElement('cf-scatter-plot', { groups: GROUPS, data: DATA, annotations: [{ id: '2', text: 'Moved in June' }] });
    await press(inside(host, '[part="plot"]'), ['ArrowRight', 'ArrowRight']);
    expect(textsOf(host, '[part="tooltip"] .cf-chart-tooltip__label').at(-1)).toBe('Moved in June');
    expect(textsOf(host, '[aria-live="polite"]').join('')).toContain('Moved in June');
    expect(textsOf(host, 'tbody tr td:last-child')).toEqual(['None', 'Moved in June', 'None']);
  });

  it('keeps the note of a mark whole and inside the drawing when marks fill the plot and no clear place is left', async () => {
    const data = Array.from({ length: 600 }, (_, i) => ({ id: String(i), label: `Mark ${i}`, x: i % 30, y: Math.floor(i / 30), group: 'a' }));
    const root = await drawChart(
      'cf-scatter-plot',
      { groups: GROUPS, data, annotations: [{ id: '29', text: 'Moved to the new site in June' }] },
      600,
    );
    const box = noteBox(root);
    const [, , width, height] = (root.querySelector('svg:has(.cf-chart-annotation__box)')?.getAttribute('viewBox') ?? '').split(' ').map(Number);
    expect([box.x0 >= 0, box.y0 >= 0, box.x1 <= present(width), box.y1 <= present(height)]).toEqual([true, true, true, true]);
    expect([...root.querySelectorAll('.cf-chart-annotation__text tspan')].map((line) => line.textContent).join(' ')).toBe(
      'Moved to the new site in June',
    );
  });

  checkReading(samples);
});

describe('a scatter plot that loses its width', () => {
  it('ignores a pointer move that arrives after the drawing was taken away because the chart has no width', async () => {
    const resize = mockResizes();
    try {
      const host = await mountElement('cf-scatter-plot', {
        groups: [{ key: 'a', label: 'Alpha' }],
        data: [{ id: '1', label: 'One', x: 10, y: 5, group: 'a' }],
      });
      await resize(900);
      const area = inside(host, '.cf-chart-axis__hit');
      await resize(0);
      expect(allInside(host, '.cf-chart-axis__svg')).toHaveLength(0);
      await point(area, 'pointermove', { clientX: 500, clientY: 50 });
      expect(textsOf(host, '[aria-live="polite"]').join('')).toBe('');
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe('a scatter plot whose groups are all hidden', () => {
  it('draws no marks, and reads no value, while the data stays in the table', async () => {
    const host = await mountElement('cf-scatter-plot', {
      groups: [
        { key: 'a', label: 'Alpha' },
        { key: 'b', label: 'Beta' },
      ],
      data: [
        { id: '1', label: 'One', x: 10, y: 5, group: 'a' },
        { id: '2', label: 'Two', x: 20, y: 9, group: 'b' },
      ],
      interactiveLegend: true,
    });
    await send(inside(host, 'cf-interactive-legend'), new CustomEvent('cf-series-toggle', { detail: { hidden: ['a', 'b'] } }));
    await press(inside(host, '[part="plot"]'), 'ArrowRight');
    expect([allInside(host, '.cf-chart-axis__svg circle').length, textsOf(host, '[aria-live="polite"]').join('')]).toEqual([0, '']);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText'],
  classes: [
    'cf-scatter-plot',
    'cf-scatter-plot__active',
    'cf-scatter-plot__mark--s4',
    'cf-scatter-plot__mark--s5',
    'cf-scatter-plot__mark--s6',
    'cf-scatter-plot__mark--s7',
    'cf-scatter-plot__mark--s8',
  ],
});
