// What each sample looks like on a page, as text, so the pages of two frameworks can be compared: the same sample has to come out the same on both.
import { z } from 'zod';

/** A part that takes room: its element and classes, its left, top, width and height inside the sample, and its colors and type. */
const partSchema = z.object({ name: z.string(), place: z.array(z.number()).readonly(), look: z.string() }).readonly();
type Part = z.infer<typeof partSchema>;
/** One sample as it is drawn: its name, and its parts in the order they are drawn. */
export const drawingSchema = z.object({ title: z.string(), parts: z.array(partSchema).readonly() }).readonly();
export type Drawing = z.infer<typeof drawingSchema>;

/** Runs in the page once it is drawn, and reads every sample. The answer is JSON text: one text leaves a page far sooner than 40,000 objects do. */
export function readDrawings(): string {
  const tenth = (value: number): number => Math.round(value * 10) / 10;
  // The elements below one, in the order they are drawn, with what each component draws inside itself.
  const within = (top: Element): Element[] => {
    const found: Element[] = [];
    const left: Element[] = [...top.children].toReversed();
    for (let at = left.pop(); at !== undefined; at = left.pop()) {
      found.push(at);
      left.push(...[...(at.shadowRoot?.children ?? []), ...at.children].toReversed());
    }
    return found;
  };
  const partOf = (one: Element, origin: DOMRect): Part[] => {
    const box = one.getBoundingClientRect();
    // A browser adds the body of a table where the HTML has none, and the template of a framework does not. It draws nothing of its own.
    if ((box.width < 0.5 && box.height < 0.5) || one.localName === 'tbody') {
      return [];
    }
    const style = getComputedStyle(one);
    const place = [box.left - origin.left, box.top - origin.top, box.width, box.height].map(tenth);
    return [
      {
        name: [one.localName, ...one.classList].join('.'),
        place,
        look: [style.color, style.backgroundColor, style.borderTopColor, style.font].join(', '),
      },
    ];
  };
  const samples = [...document.querySelectorAll<HTMLElement>('[data-sheet="sample"]')].map((section) => ({ section, elements: within(section) }));
  // Firefox evens out the columns of a text from where they ended the time before, so their height depends on how often the page was laid out
  // while it loaded. Text in columns is laid out afresh before it is read, which comes out the same every time.
  const inColumns = samples
    .flatMap(({ elements }) => elements)
    .filter((one): one is HTMLElement => one instanceof HTMLElement && getComputedStyle(one).columnCount !== 'auto');
  const shown = inColumns.map((one) => one.style.display);
  inColumns.forEach((one) => {
    one.style.display = 'none';
  });
  document.body.getBoundingClientRect();
  inColumns.forEach((one, index) => {
    one.style.display = shown[index] ?? '';
  });
  const drawings = samples.map(({ section, elements }): Drawing => {
    const origin = section.getBoundingClientRect();
    return { title: section.title, parts: elements.flatMap((one) => partOf(one, origin)) };
  });
  return JSON.stringify(drawings);
}

// A browser puts a line of text on a whole pixel of the window, so a part moves by less than a pixel with the place of its sample on the page.
const ROUNDING = 1;
const isSame = (one: Part | undefined, other: Part | undefined): boolean =>
  one?.name === other?.name &&
  one?.look === other?.look &&
  (one?.place ?? []).every((value, at) => Math.abs(value - (other?.place[at] ?? Infinity)) < ROUNDING);
const told = (part: Part | undefined): string => (part === undefined ? 'nothing' : `${part.name} at ${part.place.join(' ')}, ${part.look}`);

/** Names each sample that two pages draw differently, with the first part of it that differs: on the page compared with, then on the page checked. */
export function differences(expected: readonly Drawing[], actual: readonly Drawing[]): readonly string[] {
  const byTitle = new Map(actual.map((drawing) => [drawing.title, drawing.parts]));
  return expected.flatMap(({ title, parts }) => {
    const other = byTitle.get(title) ?? [];
    const places = [...Array(Math.max(parts.length, other.length)).keys()].filter((place) => !isSame(parts[place], other[place]));
    const [first] = places;
    return first === undefined ? [] : [`${title}: ${places.length} parts differ, first: ${told(parts[first])} <> ${told(other[first])}`];
  });
}
