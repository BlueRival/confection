// What a spec file reads from the drawing of a chart: the boxes of its bars and of its note, and where the label of a reference line ends. happy-dom gives an element
// no width, so the chart is told a width before it joins the page.
import { vi } from 'vitest';
import { mount, rendered } from './mount.ts';

/** A box of the drawing: its left, top, right, and bottom edges. */
export interface DrawnBox {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

/** Puts one chart in the page at the width given, sets its settings, and gives the root that holds its drawing. */
export async function drawChart(tag: string, settings: object, width = 900): Promise<ShadowRoot> {
  const wide = vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(width);
  const host = await mount(`<${tag}></${tag}>`);
  Object.assign(host, settings);
  await rendered();
  wide.mockRestore();
  if (host.shadowRoot === null) {
    throw new Error(`${tag} has no shadow root`);
  }
  return host.shadowRoot;
}

// The path of a bar that rises from the base line: it starts at the bottom left, and its two curves name the top and the right edge.
const BAR = /^M([\d.]+),([\d.]+)V[\d.]+Q[\d.]+,([\d.]+) .*Q([\d.]+),/;

/** The boxes of the bars that rise from the base line. */
export function barBoxes(root: ShadowRoot, selector: string): DrawnBox[] {
  return [...root.querySelectorAll(selector)].flatMap((bar) => {
    const found = BAR.exec(bar.getAttribute('d') ?? '');
    return found === null ? [] : [{ x0: Number(found[1]), y0: Number(found[3]), x1: Number(found[4]), y1: Number(found[2]) }];
  });
}

const numberOf = (element: Element | null, name: string): number => Number(element?.getAttribute(name) ?? Number.NaN);

/** The box of the note of the chart. */
export function noteBox(root: ShadowRoot): DrawnBox {
  const box = root.querySelector('.cf-chart-annotation__box');
  return {
    x0: numberOf(box, 'x'),
    y0: numberOf(box, 'y'),
    x1: numberOf(box, 'x') + numberOf(box, 'width'),
    y1: numberOf(box, 'y') + numberOf(box, 'height'),
  };
}

/** Where the label of the reference line ends: the label is anchored at its end. */
export function referenceLabelEnd(root: ShadowRoot): number {
  return numberOf(root.querySelector('.cf-reference-line__label'), 'x');
}

/** The bars that a box lies over. */
export function barsUnder(box: DrawnBox, bars: readonly DrawnBox[]): DrawnBox[] {
  return bars.filter((bar) => box.x0 < bar.x1 && bar.x0 < box.x1 && box.y0 < bar.y1 && bar.y0 < box.y1);
}

type DrawnPoint = [number, number];

/** The lines of the drawing, each run of every path that `selector` finds as its points in order. A path starts a new run at every M. */
export function drawnRuns(root: ShadowRoot, selector: string): DrawnPoint[][] {
  return [...root.querySelectorAll(selector)].flatMap((path) =>
    (path.getAttribute('d') ?? '')
      .split('M')
      .filter(Boolean)
      .map((run) =>
        run.split('L').map((point): DrawnPoint => {
          const [x, y] = point.split(',').map(Number);
          return [x ?? Number.NaN, y ?? Number.NaN];
        }),
      ),
  );
}

/** The boxes of the value labels of the drawing. A value label is anchored at its x, and its y is its baseline; a figure is taken as 8 px wide. */
export function valueLabelBoxes(root: ShadowRoot): DrawnBox[] {
  return [...root.querySelectorAll('.cf-chart-axis__value')].map((label) => {
    const width = (label.textContent ?? '').length * 8;
    const start = numberOf(label, 'x') - (label.getAttribute('text-anchor') === 'middle' ? width / 2 : 0);
    return { x0: start, y0: numberOf(label, 'y') - 11, x1: start + width, y1: numberOf(label, 'y') + 3 };
  });
}

// Whether the straight line from a to b passes through a box. The line runs left to right, so it has one y for every x.
function passesThrough([ax, ay]: DrawnPoint, [cf, by]: DrawnPoint, box: DrawnBox): boolean {
  const from = Math.max(ax, box.x0);
  const to = Math.min(cf, box.x1);
  if (from > to) {
    return false;
  }
  const yAt = (x: number): number => (cf === ax ? ay : ay + ((by - ay) * (x - ax)) / (cf - ax));
  return Math.min(yAt(from), yAt(to)) < box.y1 && Math.max(yAt(from), yAt(to)) > box.y0;
}

/** How many of the boxes a line of the drawing passes through. */
export function boxesStruck(boxes: readonly DrawnBox[], runs: readonly DrawnPoint[][]): number {
  return boxes.filter((box) => runs.some((run) => run.some((point, i) => i > 0 && passesThrough(run[i - 1] ?? point, point, box)))).length;
}
