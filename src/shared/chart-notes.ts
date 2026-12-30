// The notes that a chart takes in `annotations`. The text of a note is in the drawing or under it, and also in the tooltip, the reading and the
// table (chart-frame.tsx).
import type { ChartPoint } from './chart.helpers';

/** A note at a value: `at` is its label in the data. In a chart with several series, `series` is the key of the one it belongs to. */
export interface ChartNote {
  at: string;
  series?: string;
  text: string;
}

/** Whether a note belongs to a point. A point that holds every series takes the notes of each of them. */
export const isNoteAt = (note: ChartNote, { at, label, key }: ChartPoint): boolean =>
  note.at === (at ?? label) && (key === undefined || note.series === undefined || note.series === key);

/** The text of the notes at each mark, in the order of the marks, with an empty text for a mark without one. No notes at all give an empty list. */
export function textsOfNotes<Note extends { readonly text: string }, Mark>(
  notes: readonly Note[] | undefined,
  marks: readonly Mark[],
  isAt: (note: Note, mark: Mark) => boolean,
): string[] {
  const all = notes ?? [];
  const textAt = (mark: Mark): string =>
    all
      .filter((note) => isAt(note, mark))
      .map(({ text }) => text)
      .join('. ');
  return all.length === 0 ? [] : marks.map(textAt);
}

/** The height where a note takes hold of a bar: inside the bar near its end, or at its end when the bar is short. */
export const holdOfBar = (zero: number, end: number): number => (Math.abs(zero - end) > 24 ? end + Math.sign(zero - end) * 14 : end);
