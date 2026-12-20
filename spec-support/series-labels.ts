// What a spec file asks of the labels that a chart draws inside its fills: each label names the series of its fill, and the style of the chart gives a label of each
// series the label color that the palette has for that series.
import fs from 'node:fs';
import path from 'node:path';
import { PREFIX } from './spec-root.ts';

const SLOTS = [1, 2, 3, 4, 5, 6, 7, 8];
const SERIES = /--(s[1-8])(?:\s|$)/;

const seriesOf = (element: Element | null): string | undefined => SERIES.exec(element?.getAttribute('class') ?? '')?.[1];

// The fill that a label lies in: the nearest element before the label that is not a label itself. A chart draws a fill and then its labels.
function fillOf(label: Element, labelClass: string): Element | null {
  let before = label.previousElementSibling;
  while (before !== null && before.classList.contains(labelClass)) {
    before = before.previousElementSibling;
  }
  return before;
}

/**
 * The labels (by their text) that lie in a fill of a series and do not name that series in their class: a fill with `--s3` in its class takes a label with `--s3`
 * in its class. The count of the labels in such fills comes with it, so a test can tell that the drawing has some.
 */
export function labelsOffTheirFill(root: ShadowRoot, labelClass: string): { readonly inFills: number; readonly off: string[] } {
  const pairs = [...root.querySelectorAll(`.${labelClass}`)]
    .map((label) => ({ label, series: seriesOf(fillOf(label, labelClass)) }))
    .filter((pair) => pair.series !== undefined);
  return { inFills: pairs.length, off: pairs.filter((pair) => seriesOf(pair.label) !== pair.series).map((pair) => pair.label.textContent ?? '') };
}

/** The series, 1 to 8, whose rule for the label class in the style sheet does not take the label color of that series from the palette. */
export function seriesWithoutLabelColor(sheetPath: string, labelClass: string): number[] {
  const sheet = fs.readFileSync(path.resolve(sheetPath), 'utf8');
  const rule = (slot: number): string => sheet.split(`.${labelClass}--s${slot} {`)[1]?.split('}')[0] ?? '';
  return SLOTS.filter((slot) => !rule(slot).includes(`fill: var(--${PREFIX}-color-dataviz-on-categorical-${slot});`));
}
