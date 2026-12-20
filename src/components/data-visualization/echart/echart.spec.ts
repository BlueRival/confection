import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { MockInstance } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './echart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './echart.samples.ts';
import type { OptionObject } from './echart.types.ts';

const doNothing = (): void => undefined;

// What the chart gives the chart engine as its theme.
interface Theme {
  color?: string[];
  textStyle?: { fontFamily?: string };
}

// The chart engine is a mock: it draws nothing and keeps the calls it gets, so the specs do not load the real one. `zoom` is the range a reader has zoomed to.
const engine = vi.hoisted(() => ({
  calls: [] as string[],
  options: [] as OptionObject[],
  themes: [] as Theme[],
  zoom: [] as object[],
  fails: false,
}));
vi.mock('echarts/core', () => ({
  init: (_box: HTMLElement, theme: Theme) => {
    engine.calls.push('init');
    engine.themes.push(theme);
    return {
      setOption: (option: OptionObject) => {
        engine.calls.push('setOption');
        engine.options.push(option);
        if (engine.fails) {
          throw new Error('The option is not valid');
        }
      },
      setTheme: (newTheme: Theme) => {
        engine.calls.push('setTheme');
        engine.themes.push(newTheme);
      },
      resize: () => {
        engine.calls.push('resize');
      },
      dispose: () => {
        engine.calls.push('dispose');
      },
      getOption: () => ({ dataZoom: engine.zoom }),
    };
  },
  use: () => undefined,
}));
vi.mock('echarts/charts', () => ({ LineChart: 1, BarChart: 1, SankeyChart: 1, HeatmapChart: 1, GraphChart: 1 }));
vi.mock('echarts/components', () => ({
  GridComponent: 1,
  TooltipComponent: 1,
  DataZoomComponent: 1,
  VisualMapComponent: 1,
  LegendComponent: 1,
  AriaComponent: 1,
  CalendarComponent: 1,
  TitleComponent: 1,
}));
vi.mock('echarts/features', () => ({ LegacyGridContainLabel: 1, LabelLayout: 1 }));
vi.mock('echarts/renderers', () => ({ SVGRenderer: 1 }));

const TABLE = {
  columns: ['Service', 'Spend', 'Note'],
  rows: [
    ['Compute', 1234567, 'high'],
    ['Storage', 0, ''],
    ['Network', -5, ''],
  ],
};

describe('echart', () => {
  it('renders cf-echart with its defaults', async () => {
    const host = await mount('<cf-echart></cf-echart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('names the chart from its heading and description, shows the heading unless it is hidden, and keeps the name when it is hidden', async () => {
    const host = await mountElement('cf-echart', { heading: 'Spend', description: 'Spend by service.' });
    expect(inside(host, '[part="chart"]').getAttribute('aria-label')).toBe('Spend. Spend by service.');
    expect(textsOf(host, '[part="title"], [part="description"]')).toEqual(['Spend', 'Spend by service.']);
    Reflect.set(host, 'hideHeading', true);
    await rendered();
    expect(allInside(host, '[part="title"]')).toHaveLength(0);
    expect(inside(host, '[part="chart"]').getAttribute('aria-label')).toBe('Spend. Spend by service.');
    const bare = await mountElement('cf-echart', { description: 'Only text.' });
    expect(inside(bare, '[part="chart"]').getAttribute('aria-label')).toBe('Only text.');
  });

  it('writes the data table with the column names, numbers with thousands separators, the number columns aligned to the end, and again when the table is replaced or has no columns', async () => {
    const host = await mountElement('cf-echart', { heading: 'Spend', table: TABLE });
    expect(textsOf(host, 'thead th')).toEqual(['Service', 'Spend', 'Note']);
    expect(textsOf(host, 'tbody th, tbody td')).toEqual(['Compute', '1,234,567', 'high', 'Storage', '0', '', 'Network', '-5', '']);
    expect(textsOf(host, 'caption')).toEqual(['Spend']);
    expect(allInside(host, 'thead th').map((th) => th.classList.contains('cf-chart-data-table__number'))).toEqual([false, true, false]);
    Reflect.set(host, 'table', { columns: ['Name'], rows: [['One']] });
    await rendered();
    expect(textsOf(host, 'tbody th')).toEqual(['One']);
    Reflect.set(host, 'table', { columns: [], rows: [] });
    await rendered();
    expect(allInside(host, '[part="table"]')).toHaveLength(0);
  });
});

const familyOf = (theme: Theme | undefined): string | undefined => theme?.textStyle?.fontFamily;

// The fonts have not come after three seconds.
async function passTheLimit(limit: MockInstance<typeof setTimeout>): Promise<void> {
  const [end] = limit.mock.calls.find(([, time]) => time === 3000) ?? [];
  if (typeof end === 'function') {
    end();
  }
  await vi.waitFor(() => expect(engine.calls).toContain('setOption'));
}

// The fonts of the page as a mock. `loaded` says whether they are there, and `done` ends the loading that the chart asked for.
function mockFonts(loaded: boolean, status = 'loaded'): { asked: string[]; done: () => Promise<void> } {
  const asked: string[] = [];
  let finish = doNothing;
  const loading = new Promise<void>((resolve) => {
    finish = resolve;
  });
  const load = (font: string, text: string): Promise<void> => {
    asked.push(`${font} ${text}`);
    return loading;
  };
  Object.defineProperty(document, 'fonts', {
    configurable: true,
    value: { check: () => loaded, load, [Symbol.iterator]: () => [{ status }].values() },
  });
  const style = getComputedStyle(document.documentElement);
  vi.spyOn(window, 'getComputedStyle').mockReturnValue(
    Object({ fontSize: style.fontSize, getPropertyValue: (name: string) => (name === '--cf-font-family-text' ? 'Brand' : '') }),
  );
  return {
    asked,
    done: async () => {
      finish();
      await new Promise((resolve) => {
        setTimeout(resolve);
      });
    },
  };
}

// The calls the engine got since the last look.
const calls = (): string[] => engine.calls.splice(0);

let resized: () => void = doNothing;

describe('the drawing of an echart', () => {
  const OPTION = {
    xAxis: { type: 'category', data: ['Jan', 'Feb'] },
    yAxis: {},
    dataZoom: [{ type: 'slider' }],
    series: [{ type: 'line', name: 'Spend', data: [1, 2] }],
  };
  let width = 600;

  beforeEach(() => {
    width = 600;
    Object.assign(engine, { calls: [], options: [], themes: [], zoom: [], fails: false });
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(() => width);
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: () => void) {
          resized = callback;
        }
        observe(): void {}
        unobserve(): void {}
        disconnect(): void {}
      },
    );
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    Reflect.deleteProperty(document, 'fonts');
    document.documentElement.removeAttribute('data-theme');
  });

  // The engine keeps every text width it measured, so a chart drawn before its font is there would keep the widths of another font.
  it('draws only when the fonts of its texts are there, and draws the option of that moment', async () => {
    const fonts = mockFonts(false);
    const host = await mountElement('cf-echart', { option: OPTION });
    expect(calls()).toEqual([]);
    expect(fonts.asked[0]).toMatch(/Brand.*J/);
    Reflect.set(host, 'option', { ...OPTION, xAxis: { data: ['Late'] } });
    await rendered();
    await fonts.done();
    expect(calls()).toEqual(['init', 'setOption']);
    expect(engine.options[0]?.xAxis).toMatchObject({ data: ['Late'] });
  });

  it('draws at once when its fonts are there', async () => {
    mockFonts(true);
    await mountElement('cf-echart', { option: OPTION });
    expect(calls()).toEqual(['init', 'setOption']);
  });

  it('waits for a font that WebKit calls failed and there while it loads', async () => {
    const fonts = mockFonts(true, 'error');
    await mountElement('cf-echart', { option: OPTION });
    expect(calls()).toEqual([]);
    await fonts.done();
    expect(calls()).toEqual(['init', 'setOption']);
  });

  it('is not drawn when it left the page while its fonts loaded', async () => {
    const fonts = mockFonts(false);
    const host = await mountElement('cf-echart', { option: OPTION });
    host.remove();
    await fonts.done();
    expect(calls()).toEqual([]);
  });

  it('draws without its fonts when they do not come in three seconds, and again with them when they come', async () => {
    const fonts = mockFonts(false);
    const limit = vi.spyOn(globalThis, 'setTimeout');
    await mountElement('cf-echart', { option: OPTION });
    expect(calls()).toEqual([]);
    await passTheLimit(limit);
    expect(calls()).toEqual(['init', 'setOption']);
    engine.zoom = [{ start: 10, end: 40 }];
    await fonts.done();
    expect(calls()).toEqual(['setTheme', 'setOption']);
    // The engine keeps the widths of each font list for all charts, so the widths of the first drawing are not under the list of the second.
    expect(familyOf(engine.themes.at(-2))).not.toBe('Brand');
    expect(familyOf(engine.themes.at(-1))).toBe('Brand');
    expect(engine.options.at(-1)?.dataZoom).toMatchObject([{ start: 10, end: 40 }]);
  });

  it('shows a new option at once while its fonts are late', async () => {
    mockFonts(false);
    const limit = vi.spyOn(globalThis, 'setTimeout');
    const host = await mountElement('cf-echart', { option: OPTION });
    await passTheLimit(limit);
    calls();
    Reflect.set(host, 'option', { ...OPTION, xAxis: { data: ['Late'] } });
    await rendered();
    expect(calls()).toEqual(['setOption']);
  });

  it('waits for a width, draws once, then only resizes, and keeps one chart when the option changes', async () => {
    width = 0;
    const host = await mountElement('cf-echart', { option: OPTION });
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
    const host = await mountElement('cf-echart', { option: { ...OPTION, legend: {}, series } });
    host.style.setProperty('--cf-type-label-sm-font-size', '12px');
    host.style.setProperty('--cf-space-200', '16px');
    resized();
    calls();
    width = 100;
    resized();
    expect(calls()).toEqual(['resize', 'setOption']);
  });

  it('draws again when the page theme changes, and keeps the range the reader zoomed to', async () => {
    await mountElement('cf-echart', { option: OPTION });
    calls();
    engine.zoom = [{ start: 20, end: 60 }];
    document.documentElement.setAttribute('data-theme', 'dark');
    await vi.waitFor(() => {
      expect(engine.calls).toContain('setOption');
    });
    expect(engine.options.at(-1)?.dataZoom).toMatchObject([{ start: 20, end: 60 }]);
  });

  it('starts the colors at the color start, and gives the chart the new colors each time it changes', async () => {
    const colors = ['#000001', '#000002', '#000003', '#000004', '#000005', '#000006', '#000007', '#000008'];
    const host = await mountElement('cf-echart', { option: OPTION });
    colors.forEach((color, i) => {
      host.style.setProperty(`--cf-color-dataviz-categorical-${i + 1}`, color);
    });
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
    const host = await mountElement('cf-echart', { option: OPTION, height: 'lg' });
    const sizes = (): string[] => [...inside(host, '[part="chart"]').classList].filter((name) => name.includes('--'));
    expect(sizes()).toEqual(['cf-echart__chart--lg']);
    Reflect.set(host, 'height', 'huge');
    await rendered();
    expect(sizes()).toEqual(['cf-echart__chart--md']);
  });

  it('warns once, not at every drawing, that it removed the colors of the option', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const host = await mountElement('cf-echart', { option: { ...OPTION, color: ['red'] } });
    Reflect.set(host, 'option', { ...OPTION, color: ['blue'] });
    await rendered();
    expect(warn.mock.calls.map(([text]) => String(text).slice(0, 47))).toEqual(['cf-echart: color settings in the option were re']);
    expect(JSON.stringify(engine.options.at(-1))).not.toContain('blue');
    warn.mockRestore();
  });

  it('keeps its chart and does nothing when its box loses its width, and resizes again when the width is back', async () => {
    await mountElement('cf-echart', { option: OPTION });
    calls();
    width = 0;
    resized();
    expect(calls()).toEqual([]);
    width = 600;
    resized();
    expect(calls()).toEqual(['resize']);
  });

  it('draws nothing for a theme change while its box has no width, and draws when the width comes', async () => {
    width = 0;
    await mountElement('cf-echart', { option: OPTION });
    document.documentElement.setAttribute('data-theme', 'dark');
    await rendered();
    expect(calls()).toEqual([]);
    width = 600;
    resized();
    expect(calls()).toEqual(['init', 'setOption']);
  });

  it('draws nothing when its box lost its width while its fonts loaded, and draws when the width comes', async () => {
    const fonts = mockFonts(false);
    await mountElement('cf-echart', { option: OPTION });
    width = 0;
    await fonts.done();
    expect(calls()).toEqual([]);
    width = 600;
    resized();
    await vi.waitFor(() => expect(engine.calls).toEqual(['init', 'setOption']));
  });

  it('asks for the fonts of plain latin text when the option cannot be written as text', async () => {
    const fonts = mockFonts(false);
    const unwritable = {
      ...OPTION,
      get note(): string {
        throw new Error('The note cannot be written as text');
      },
    };
    await mountElement('cf-echart', { option: unwritable });
    expect(fonts.asked[0]).toMatch(/Brand.* A$/);
  });

  it('removes the chart when the option is taken away or the element leaves the page', async () => {
    const host = await mountElement('cf-echart', { option: OPTION });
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
    const host = await mountElement('cf-echart', { option: OPTION });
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

  it('takes the colors of the new theme when the system changes between light and dark, and keeps the zoom', async () => {
    const scheme = Object.assign(new EventTarget(), { matches: false });
    vi.spyOn(window, 'matchMedia').mockReturnValue(scheme as MediaQueryList);
    const host = await mountElement('cf-echart', { option: OPTION });
    expect(calls()).toEqual(['init', 'setOption']);
    host.style.setProperty('--cf-color-dataviz-categorical-1', '#123456');
    engine.zoom = [{ start: 10, end: 40 }];
    scheme.dispatchEvent(new Event('change'));
    expect(calls()).toEqual(['setTheme', 'setOption']);
    expect(engine.themes.at(-1)?.color?.[0]).toBe('#123456');
    expect(engine.options.at(-1)?.dataZoom).toMatchObject([{ start: 10, end: 40 }]);
    host.remove();
    calls();
    scheme.dispatchEvent(new Event('change'));
    expect(calls()).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['colorStart'],
});
