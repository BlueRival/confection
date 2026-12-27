// The notes that a chart takes in `annotations`. Each kind of chart finds the mark of a note in its own way: by the name of a category, by a date, or by
// the id of a point. The text of a note is in the drawing, and also in the tooltip, the reading and the table (chart-frame.tsx).

/** A note at the category with that label. In a chart with several series, `series` names the one it belongs to. */
export interface CategoryNote {
  label: string;
  series?: string;
  text: string;
}

/** A note at a date. In a chart with several series, `series` names the one it belongs to. */
export interface DateNote {
  date: string;
  series?: string;
  text: string;
}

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
