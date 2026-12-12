import { describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './echart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './echart.samples.ts';

// The chart engine is a mock: it draws nothing, so the specs do not load the real one.
vi.mock('echarts/core', () => ({
  init: () => ({ setOption: () => undefined, setTheme: () => undefined, resize: () => undefined, dispose: () => undefined, getOption: () => ({}) }),
  use: () => undefined,
}));
vi.mock('echarts/charts', () => ({ LineChart: 1, BarChart: 1, SankeyChart: 1, HeatmapChart: 1, GraphChart: 1 }));
vi.mock('echarts/components', () => ({ GridComponent: 1, TooltipComponent: 1, DataZoomComponent: 1, VisualMapComponent: 1, LegendComponent: 1, AriaComponent: 1, CalendarComponent: 1, TitleComponent: 1 }));
vi.mock('echarts/features', () => ({ LegacyGridContainLabel: 1, LabelLayout: 1 }));
vi.mock('echarts/renderers', () => ({ SVGRenderer: 1 }));

const TABLE = { columns: ['Service', 'Spend', 'Note'], rows: [['Compute', 1234567, 'high'], ['Storage', 0, ''], ['Network', -5, '']] };

describe('echart', () => {
  it('renders bx-echart with its defaults', async () => {
    const host = await mount('<bx-echart></bx-echart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('names the chart from its heading and description, shows the heading unless it is hidden, and keeps the name when it is hidden', async () => {
    const host = await mountElement('bx-echart', { heading: 'Spend', description: 'Spend by service.' });
    expect(inside(host, '[part="chart"]').getAttribute('aria-label')).toBe('Spend. Spend by service.');
    expect(textsOf(host, '[part="title"], [part="description"]')).toEqual(['Spend', 'Spend by service.']);
    Reflect.set(host, 'hideHeading', true);
    await rendered();
    expect(allInside(host, '[part="title"]')).toHaveLength(0);
    expect(inside(host, '[part="chart"]').getAttribute('aria-label')).toBe('Spend. Spend by service.');
    const bare = await mountElement('bx-echart', { description: 'Only text.' });
    expect(inside(bare, '[part="chart"]').getAttribute('aria-label')).toBe('Only text.');
  });

  it('writes the data table with the column names, numbers with thousands separators, the number columns aligned to the end, and again when the table is replaced or has no columns', async () => {
    const host = await mountElement('bx-echart', { heading: 'Spend', table: TABLE });
    expect(textsOf(host, 'thead th')).toEqual(['Service', 'Spend', 'Note']);
    expect(textsOf(host, 'tbody th, tbody td')).toEqual(['Compute', '1,234,567', 'high', 'Storage', '0', '', 'Network', '-5', '']);
    expect(textsOf(host, 'caption')).toEqual(['Spend']);
    expect(allInside(host, 'thead th').map((th) => th.classList.contains('bx-chart-data-table__number'))).toEqual([false, true, false]);
    Reflect.set(host, 'table', { columns: ['Name'], rows: [['One']] });
    await rendered();
    expect(textsOf(host, 'tbody th')).toEqual(['One']);
    Reflect.set(host, 'table', { columns: [], rows: [] });
    await rendered();
    expect(allInside(host, '[part="table"]')).toHaveLength(0);
  });
});

checkContract(import.meta.dirname, samples);
