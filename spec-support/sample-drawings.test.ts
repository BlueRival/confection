// The drawings of the samples, read as data: the boxes that each drawing places. A label of a connector lies inside a frame (a boundary, a
// container, a lane) or outside it, never across its edge, and it lies on no node.
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { readSamples } from '../framework-tests/samples.ts';
import { COMPONENTS } from './elements.ts';
import { ROOT } from './spec-root.ts';

interface Box {
  readonly kind: string;
  readonly x0: number;
  readonly y0: number;
  readonly x1: number;
  readonly y1: number;
}

const RECT = /<rect class="([^"]+)" x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="([\d.]+)"/g;
const LABEL = 'bx-edge-label__plate';
const isFrame = (box: Box): boolean => /__(frame|band|header)$/.test(box.kind);
const isNode = (box: Box): boolean => /-node__(shape|stack)$/.test(box.kind);

const boxesOf = (html: string): Box[] =>
  [...html.matchAll(RECT)].map(([, kind = '', x = '', y = '', width = '', height = '']) => ({ kind, x0: Number(x), y0: Number(y), x1: Number(x) + Number(width), y1: Number(y) + Number(height) }));

const overlaps = (a: Box, b: Box): boolean => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
const inside = (a: Box, b: Box): boolean => a.x0 >= b.x0 && a.x1 <= b.x1 && a.y0 >= b.y0 && a.y1 <= b.y1;
const misplaces = (label: Box, box: Box): boolean => overlaps(label, box) && (isNode(box) || (isFrame(box) && !inside(label, box)));

/** What each label of a drawing lies across or on: one line for each label and box. */
function misplacedLabels(html: string): string[] {
  const boxes = boxesOf(html);
  return boxes
    .filter((box) => box.kind === LABEL)
    .flatMap((label) => boxes.filter((box) => misplaces(label, box)).map((box) => `the label at ${label.x0},${label.y0} lies across ${box.kind} at ${box.x0},${box.y0}`));
}

describe('the drawings of the samples', () => {
  it('place every label of a connector inside or outside each frame, never across its edge, and on no node', async () => {
    const samples = await readSamples(path.join(ROOT, COMPONENTS), () => false);
    const found = samples.flatMap((sample) => misplacedLabels(sample.html).map((line) => `${sample.element}, ${sample.name}: ${line}`));
    expect(found).toEqual([]);
  });

  it('find a label that lies across the edge of a frame, and one that lies on a node', () => {
    const frame = '<rect class="bx-boundary__frame" x="0" y="0" width="100" height="100">';
    const node = '<rect class="bx-service-node__shape" x="200" y="0" width="100" height="40">';
    const across = '<rect class="bx-edge-label__plate" x="90" y="10" width="40" height="20">';
    const onNode = '<rect class="bx-edge-label__plate" x="250" y="10" width="40" height="20">';
    const clear = '<rect class="bx-edge-label__plate" x="20" y="60" width="40" height="20">';
    expect(misplacedLabels(frame + node + across + onNode + clear)).toEqual([
      'the label at 90,10 lies across bx-boundary__frame at 0,0',
      'the label at 250,10 lies across bx-service-node__shape at 200,0',
    ]);
  });
});
