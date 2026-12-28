import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { checkContract } from '../../../../spec-support/contract.ts';
import { drawChart, noteBox } from '../../../../spec-support/chart-drawing.ts';
import type { Sample } from '../../../../spec-support/sample.ts';
import { SPEC_ROOT } from '../../../../spec-support/spec-root.ts';
import { samplesSchema } from '../../../../spec-support/sample.ts';
import { press } from '../../../../spec-support/user.ts';
import '../area-chart/area-chart.tsx';
import '../bar-chart/bar-chart.tsx';
import '../bubble-chart/bubble-chart.tsx';
import '../burn-down-chart/burn-down-chart.tsx';
import '../burn-up-chart/burn-up-chart.tsx';
import '../candlestick-chart/candlestick-chart.tsx';
import '../column-chart/column-chart.tsx';
import '../combo-chart/combo-chart.tsx';
import '../grouped-bar-chart/grouped-bar-chart.tsx';
import '../line-chart/line-chart.tsx';
import '../scatter-plot/scatter-plot.tsx';
import '../stacked-area-chart/stacked-area-chart.tsx';
import '../throughput-chart/throughput-chart.tsx';
import '../waterfall-chart/waterfall-chart.tsx';
import { samples } from './chart-annotation.samples.ts';

const GROUP = path.join(import.meta.dirname, '..');
const TEXT = 'Something happened here';

// The names in the section of the page under a heading.
function namesUnder(heading: string): readonly string[] {
  const guidance = fs.readFileSync(path.join(import.meta.dirname, 'chart-annotation.guidance.md'), 'utf8');
  const section = guidance.split(/^##+ /mu).find((part) => part.startsWith(heading)) ?? '';
  const names = [...section.matchAll(/`([a-z]+(?:-[a-z]+)*)`/gu)].map(([, name = '']) => name);
  return names.filter((name) => fs.existsSync(path.join(GROUP, name))).toSorted();
}

// The settings of every component, from the docs that the compiler writes.
const docsSchema = z.object({ components: z.array(z.object({ tag: z.string(), props: z.array(z.object({ name: z.string() })) })) });
const { components } = docsSchema.parse(JSON.parse(fs.readFileSync(path.join(SPEC_ROOT, 'docs.json'), 'utf8')));
const noted = new Set(components.filter(({ props }) => props.some(({ name }) => name === 'annotations')).map(({ tag }) => tag));
const takesNotes = (name: string): boolean => noted.has(`cf-${name}`);
const NO_CHARTS: ReadonlySet<string> = new Set(['chart-layout', 'chart-empty-state', 'interactive-legend']);
const charts = fs.readdirSync(GROUP).filter((name) => fs.existsSync(path.join(GROUP, name, `${name}.tsx`)) && !NO_CHARTS.has(name));

const markSchema = z.object({ label: z.string().optional(), date: z.string().optional(), id: z.string().optional() });

// The settings of the first sample of a chart.
async function settingsOf(name: string): Promise<Sample['settings'] & object> {
  const module = z.object({ samples: samplesSchema }).parse(await import(`../${name}/${name}.samples.ts`));
  return module.samples[0]?.settings ?? {};
}

describe('the page of chart-annotation', () => {
  it('names every chart that takes notes, and every other chart with a reason', () => {
    expect(namesUnder('Charts that take notes')).toEqual(charts.filter(takesNotes));
    expect(namesUnder('Charts without notes').filter((name) => charts.includes(name))).toEqual(charts.filter((name) => !takesNotes(name)));
  });

  // A scatter plot sorts its points and names them by id, so the note is found by the text and not by its place in the data.
  it.each(charts.filter(takesNotes))('is right that %s draws a note, and gives its text in the tooltip, the reading and the table', async (name) => {
    const settings = await settingsOf(name);
    const first = markSchema.parse(z.array(z.json()).parse(settings['data'])[0]);
    const mark = first.id === undefined ? { label: first.label, date: first.date } : { id: first.id };
    const root = await drawChart(`cf-${name}`, { ...settings, annotations: [{ ...mark, text: TEXT }] });
    const box = noteBox(root);
    expect(Math.min(box.x0, box.y0, 900 - box.x1)).toBeGreaterThanOrEqual(0);
    expect(root.querySelector('table')?.textContent).toContain(TEXT);
    const plot = root.querySelector<HTMLElement>('[part="plot"]') ?? document.body;
    const isRead = (): boolean => root.querySelector('[aria-live]')?.textContent?.includes(TEXT) === true;
    for (let steps = 0; steps < 40 && !isRead(); steps += 1) {
      await press(plot, 'ArrowRight');
    }
    expect(isRead()).toBe(true);
    expect(root.querySelector('[part="tooltip"]')?.textContent).toContain(TEXT);
  });

  it.each(charts.filter(takesNotes))('%s leaves out a note at a mark that is not in its data', async (name) => {
    const gone = { label: 'Not here', date: '1999-01-01', id: 'not-here', text: TEXT };
    const root = await drawChart(`cf-${name}`, { ...(await settingsOf(name)), annotations: [gone] });
    expect(root.querySelectorAll('.cf-chart-annotation__box')).toHaveLength(0);
    expect(root.querySelector('table')?.textContent).not.toContain(TEXT);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-chart-annotation__box', 'cf-chart-annotation__leader', 'cf-chart-annotation__ring', 'cf-chart-annotation__text'],
});
