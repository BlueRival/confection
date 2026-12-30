import { afterEach, describe, expect, it, vi } from 'vitest';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountSample } from '../../../../spec-support/mount-sample.ts';
import { textsOf } from '../../../../spec-support/user.ts';
import { bandPath, circleIn, flowsIn, layOut } from './alluvial-chart.helpers.ts';
import { samples } from './alluvial-chart.samples.ts';
import type { AlluvialLayout, Flow } from './alluvial-chart.types.ts';
import './alluvial-chart.tsx';

const flow = (from: string, to: string, value: number, stage?: number): Flow => ({ from, to, value, ...(stage ? { stage } : {}) });
const itemsIn = ({ nodes }: AlluvialLayout, stage: number): string[] =>
  nodes
    .filter((node) => node.stage === stage)
    .toSorted((a, b) => a.y - b.y)
    .map(({ name }) => name);
const [budget, plans] = samples;

describe('alluvial-chart', () => {
  checkReading(samples);

  it('says the flow, its value and its share of what leaves the item', async () => {
    const host = await mountSample(plans ?? { name: '', html: '' });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'End']);
    expect(texts).toEqual(['Free (January) to Free (February), 77.3% of Free: 3,100', 'Team (February) to Team (March), 96.4% of Team: 1,080']);
    expect(told[1]).toMatchObject({ index: 14, label: 'Team', series: 'Team', value: 1080 });
  });

  it('has every flow in the table, with its share', async () => {
    const host = await mountSample(budget ?? { name: '', html: '' });
    expect(textsOf(host, 'tbody tr')).toHaveLength(12);
    expect(textsOf(host, 'thead th')).toEqual(['From', 'To', 'Value', 'Share of what leaves the source']);
  });
});

describe('the stages of cf-alluvial-chart', () => {
  it('follow from the flows, also for an item that is reached by a short and a long way', () => {
    const layout = layOut([flow('Tax', 'Fund', 5), flow('Fund', 'Schools', 3), flow('Tax', 'Schools', 2)], 200);
    expect([0, 1, 2].map((stage) => itemsIn(layout, stage))).toEqual([['Tax'], ['Fund'], ['Schools']]);
  });

  it('are those of the data when each flow has one, and an item keeps its place and its color in all of them', () => {
    const layout = layOut([flow('A', 'B', 1, 1), flow('B', 'A', 9, 1), flow('A', 'B', 9, 2), flow('B', 'B', 1, 2)], 200);
    expect([0, 1, 2].map((stage) => itemsIn(layout, stage))).toEqual([['A', 'B'], ['A', 'B'], ['B']]);
    expect(new Set(layout.nodes.filter(({ name }) => name === 'B').map(({ slot }) => slot))).toEqual(new Set([2]));
  });

  it('put the items next to what they are joined to, so that bands do not cross', () => {
    const layout = layOut([flow('A', 'X', 1), flow('B', 'Y', 1), flow('C', 'Z', 1), flow('A', 'Y', 0.1), flow('C', 'W', 1)], 300);
    const order = itemsIn(layout, 1);
    expect(order.indexOf('X')).toBeLessThan(order.indexOf('Y'));
    expect(order.indexOf('Y')).toBeLessThan(order.indexOf('W'));
  });

  it('stand in the order that the data states for them, and those that it does not name come after, in the order of the chart', () => {
    const flows = [flow('A', 'X', 1), flow('B', 'Y', 1), flow('C', 'Z', 1)];
    expect(itemsIn(layOut(flows, 300), 1)).toEqual(['X', 'Y', 'Z']);
    const stated = layOut(flows, 300, [[], ['Z', 'Not there', 'X']]);
    expect(itemsIn(stated, 1)).toEqual(['Z', 'X', 'Y']);
    // The first stage has no stated order, so it follows the second.
    expect(itemsIn(stated, 0)).toEqual(['C', 'A', 'B']);
  });

  it('stand in the stated order of each stage also for an item that is in several', async () => {
    const data = [flow('A', 'A', 5, 1), flow('B', 'B', 5, 1)];
    expect(itemsIn(layOut(data, 200, [['B', 'A']]), 0)).toEqual(['B', 'A']);
    expect(itemsIn(layOut(data, 200, [['B', 'A']]), 1)).toEqual(['A', 'B']);
    const root = await drawChart('cf-alluvial-chart', {
      label: 'Flows',
      data,
      order: [
        ['B', 'A'],
        ['B', 'A'],
      ],
    });
    expect([...root.querySelectorAll('tbody tr')].map((row) => row.firstElementChild?.textContent)).toEqual(['B', 'A']);
  });

  it('cannot hold a flow that leads back', async () => {
    const circle = [flow('A', 'B', 1), flow('B', 'C', 1), flow('C', 'A', 1)];
    expect(circleIn(circle)).toBeDefined();
    expect(circleIn([flow('A', 'A', 1)])).toBeDefined();
    expect(circleIn([flow('A', 'A', 1, 1)])).toBeUndefined();
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const root = await drawChart('cf-alluvial-chart', { label: 'Flows', data: circle });
    expect(root.querySelectorAll('path')).toHaveLength(0);
    expect(error).toHaveBeenCalledTimes(1);
    expect(String(error.mock.calls[0]?.[0])).toContain('leads back to an earlier stage');
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });
});

describe('the bands of cf-alluvial-chart', () => {
  it('are as thick as their value, fill both ends of an item, and stay inside the drawing', () => {
    const { nodes, bands } = layOut([flow('A', 'X', 30), flow('A', 'Y', 10), flow('B', 'Y', 20)], 200);
    const [first, second] = bands;
    expect((first?.thickness ?? 0) / (second?.thickness ?? 1)).toBeCloseTo(3, 6);
    expect(second?.y0).toBeCloseTo((first?.y0 ?? 0) + (first?.thickness ?? 0), 6);
    expect(Math.min(...nodes.map(({ y }) => y))).toBeGreaterThanOrEqual(0);
    expect(Math.max(...nodes.map(({ y, h }) => y + h))).toBeLessThanOrEqual(200);
  });

  it('can be seen beside one that is a million times larger', () => {
    const { nodes, bands } = layOut([flow('A', 'X', 1_000_000), flow('A', 'Y', 1)], 200);
    expect(Math.min(...bands.map(({ thickness }) => thickness))).toBe(1.5);
    expect(Math.max(...nodes.map(({ y, h }) => y + h))).toBeLessThanOrEqual(200);
  });

  it('leave out a flow without an amount', () => {
    expect(flowsIn([flow('A', 'B', 0), flow('A', 'B', -4), flow('A', 'B', Number.NaN), flow('A', 'C', 2)])).toEqual([flow('A', 'C', 2)]);
  });

  it('go from the edge of one item to the edge of the next', () => {
    const [band] = layOut([flow('A', 'B', 1)], 100).bands;
    expect(band && bandPath({ ...band, y0: 0, y1: 20, thickness: 8 }, [10, 90])).toBe('M10,0C50,0 50,20 90,20L90,28C50,28 50,8 10,8Z');
  });

  it('take a neutral color after the first 8 items that move', () => {
    const names = Array.from({ length: 10 }, (_, n) => `Item ${n}`);
    const { nodes } = layOut(
      names.map((name) => flow(name, name, 1, 1)),
      600,
    );
    expect(nodes.filter(({ stage }) => stage === 0).map(({ slot }) => slot)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 'other', 'other']);
  });
});

const MARKS = [4, 5, 6, 7, 8].map((slot) => `cf-alluvial-chart__mark--s${slot}`);
checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  classes: [...MARKS, 'cf-alluvial-chart__flow--active', 'cf-alluvial-chart__flow--behind', 'cf-alluvial-chart__mark--other'],
});
