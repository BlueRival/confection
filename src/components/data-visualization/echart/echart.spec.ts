import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './echart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './echart.samples.ts';

// The chart engine is a mock: it draws nothing and keeps the calls it gets, so the specs do not load the real one. `zoom` is the range a reader has zoomed to.
const engine = vi.hoisted(() => ({ calls: [] as string[], options: [] as Record<string, unknown>[], themes: [] as { color?: string[] }[], zoom: [] as object[], fails: false }));
vi.mock('echarts/core', () => ({
  init: (_box: unknown, theme: object) => {
    engine.calls.push('init');
    engine.themes.push(theme);
    return {
      setOption: (option: Record<string, unknown>) => {
        engine.calls.push('setOption');
        engine.options.push(option);
        if (engine.fails) throw new Error('The option is not valid');
      },
      setTheme: (theme: object) => { engine.calls.push('setTheme'); engine.themes.push(theme); },
      resize: () => { engine.calls.push('resize'); },
      dispose: () => { engine.calls.push('dispose'); },
      getOption: () => ({ dataZoom: engine.zoom }),
    };
  },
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

describe('the drawing of an echart', () => {
  const OPTION = { xAxis: { type: 'category', data: ['Jan', 'Feb'] }, yAxis: {}, dataZoom: [{ type: 'slider' }], series: [{ type: 'line', name: 'Spend', data: [1, 2] }] };
  let width = 600;
  let resized: () => void = () => {};

  beforeEach(() => {
    width = 600;
    Object.assign(engine, { calls: [], options: [], themes: [], zoom: [], fails: false });
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(() => width);
    vi.stubGlobal('ResizeObserver', class { constructor(callback: () => void) { resized = callback; } observe(): void {} unobserve(): void {} disconnect(): void {} });
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    document.documentElement.removeAttribute('data-theme');
  });

  // The calls the engine got since the last look.
  const calls = (): string[] => engine.calls.splice(0);

  it('waits for a width, draws once, then only resizes, and keeps one chart when the option changes', async () => {
    width = 0;
    const host = await mountElement('bx-echart', { option: OPTION });
    expect(calls()).toEqual([]);
    width = 600;
    resized();
    expect(calls()).toEqual(['init', 'setOption']);
    resized();
    expect(calls()).toEqual(['resize']);
    Reflect.set(host, 'option', { ...OPTION, series: [{ type: 'line', name: 'Cost', data: [3] }] });
    await rendered();
    expect(calls()).toEqual(['setOption']);
    expect(engine.options.at(-1)?.series).toMatchObject([{ name: 'Cost', data: [3] }]);
  });

  it('takes the new width of its box and draws again when a narrower box wraps the legend onto more rows', async () => {
    const series = Array.from({ length: 12 }, (_, i) => ({ type: 'line', name: `Service number ${i}`, data: [i] }));
    const host = await mountElement('bx-echart', { option: { ...OPTION, legend: {}, series } });
    host.style.setProperty('--bx-type-label-sm-font-size', '12px');
    host.style.setProperty('--bx-space-200', '16px');
    resized();
    calls();
    width = 100;
    resized();
    expect(calls()).toEqual(['resize', 'setOption']);
  });

  it('draws again when the page theme changes, and keeps the range the reader zoomed to', async () => {
    await mountElement('bx-echart', { option: OPTION });
    calls();
    engine.zoom = [{ start: 20, end: 60 }];
    document.documentElement.setAttribute('data-theme', 'dark');
    await vi.waitFor(() => { expect(engine.calls).toContain('setOption'); });
    expect(engine.options.at(-1)?.dataZoom).toMatchObject([{ start: 20, end: 60 }]);
  });

  it('starts the colors at the color start, and gives the chart the new colors each time it changes', async () => {
    const colors = ['#000001', '#000002', '#000003', '#000004', '#000005', '#000006', '#000007', '#000008'];
    const host = await mountElement('bx-echart', { option: OPTION });
    colors.forEach((color, i) => { host.style.setProperty(`--bx-color-dataviz-categorical-${i + 1}`, color); });
    Reflect.set(host, 'colorStart', 3);
    await rendered();
    expect(engine.themes.at(-1)?.color).toEqual([...colors.slice(2), ...colors.slice(0, 2)]);
    calls();
    Reflect.set(host, 'colorStart', 1);
    await rendered();
    expect(calls()).toEqual(['setTheme', 'setOption']);
    expect(engine.themes.at(-1)?.color).toEqual(colors);
  });

  it('gives the chart box the size the height names, and the medium one for a height it does not know', async () => {
    const host = await mountElement('bx-echart', { option: OPTION, height: 'lg' });
    const sizes = (): string[] => [...inside(host, '[part="chart"]').classList].filter((name) => name.includes('--'));
    expect(sizes()).toEqual(['bx-echart__chart--lg']);
    Reflect.set(host, 'height', 'huge');
    await rendered();
    expect(sizes()).toEqual(['bx-echart__chart--md']);
  });

  it('removes the chart when the option is taken away or the element leaves the page', async () => {
    const host = await mountElement('bx-echart', { option: OPTION });
    calls();
    Reflect.set(host, 'option', null);
    await rendered();
    expect(calls()).toEqual(['dispose']);
    Reflect.set(host, 'option', OPTION);
    await rendered();
    expect(calls()).toEqual(['init', 'setOption']);
    host.remove();
    expect(calls()).toEqual(['dispose']);
  });

  it('gives the next option a new chart after an option the engine refuses', async () => {
    const host = await mountElement('bx-echart', { option: OPTION });
    calls();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    engine.fails = true;
    Reflect.set(host, 'option', { ...OPTION, series: [] });
    await rendered();
    expect(calls()).toEqual(['setOption', 'dispose']);
    engine.fails = false;
    Reflect.set(host, 'option', { ...OPTION });
    await rendered();
    expect(calls()).toEqual(['init', 'setOption']);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['colorStart'],
});
