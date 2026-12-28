// The outline of a page: its sections in their order, each with its number. A section, a link to a section and a table of contents all read it, and draw
// again when a section is added, moved, renamed or removed. The order is the order of the elements in the document (or in the shadow root that holds them).
import { markOf } from './section-mark';
import type { Numbering } from './section-mark';

export const SECTION_TAG = 'cf-section';
const TOP_LEVEL = 2;
const LOWEST_LEVEL = 6;

/** The settings of a section that the outline reads from its element. */
export interface SectionElement extends HTMLElement {
  heading: string;
  numbering?: Numbering;
  start?: number;
  numberLabel: string;
  headingLevel?: number;
}

export interface OutlineEntry {
  readonly section: SectionElement;
  readonly heading: string;
  /** The number with the numbers of the sections around it, as in 4.2, or an empty text. */
  readonly number: string;
  /** The number with the word before it, as in Appendix A. */
  readonly label: string;
  /** 1 for a section that lies in no other. */
  readonly depth: number;
  readonly headingLevel: number;
}

export type Outline = ReadonlyMap<Element, OutlineEntry>;
type Counts = Partial<Record<Numbering, number>>;
type Root = Document | ShadowRoot;

const isRoot = (node: Node): node is Root => 'querySelectorAll' in node;
const isSection = (element: Element): element is SectionElement => element.localName === SECTION_TAG;
const sectionAround = (section: Element): Element | null => section.parentElement?.closest(SECTION_TAG) ?? null;

// A section in one without a number has none either, unless it says how it is numbered.
function numberingOf(section: SectionElement, around: OutlineEntry | undefined): Numbering {
  const inherited = around !== undefined && around.number === '' ? 'none' : 'numbers';
  return section.numbering ?? inherited;
}

function numberOf(section: SectionElement, around: OutlineEntry | undefined, counts: Counts): string {
  const numbering = numberingOf(section, around);
  if (numbering === 'none') {
    return '';
  }
  // Each style counts by itself, so the first appendix after section 3 is A.
  const count = section.start ?? (counts[numbering] ?? 0) + 1;
  counts[numbering] = count;
  return [around?.number, markOf(count, numbering)].filter(Boolean).join('.');
}

function entryOf(section: SectionElement, around: OutlineEntry | undefined, number: string): OutlineEntry {
  return {
    section,
    heading: section.heading,
    number,
    label: number === '' ? '' : [section.numberLabel, number].filter(Boolean).join(' '),
    depth: (around?.depth ?? 0) + 1,
    headingLevel: section.headingLevel ?? Math.min(LOWEST_LEVEL, (around?.headingLevel ?? TOP_LEVEL - 1) + 1),
  };
}

function readOutline(sections: readonly Element[]): Outline {
  const outline = new Map<Element, OutlineEntry>();
  const countsIn = new Map<Element | null, Counts>();
  for (const section of sections.filter(isSection)) {
    const parent = sectionAround(section);
    const counts = countsIn.get(parent) ?? {};
    countsIn.set(parent, counts);
    const around = parent === null ? undefined : outline.get(parent);
    outline.set(section, entryOf(section, around, numberOf(section, around, counts)));
  }
  return outline;
}

const known = new Map<Node, Outline>();
const listeners = new Set<() => void>();
let isTold = true;

function tell(): void {
  isTold = true;
  known.clear();
  for (const listener of listeners) {
    listener();
  }
}

/** Says that a section came, went, or has other settings. Those that watch the outline hear of all the changes of one moment at once. */
export function outlineChanged(): void {
  known.clear();
  if (isTold) {
    isTold = false;
    queueMicrotask(tell);
  }
}

/** Calls the listener after each change of the outline, until the function it gives back is called. */
export function watchOutline(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** All elements that match in the document or the shadow root that holds the element, or none when it is in no page. */
export function allAround(element: Element, selector: string): readonly Element[] {
  const root = element.getRootNode();
  return element.isConnected && isRoot(root) ? [...root.querySelectorAll(selector)] : [];
}

/** The outline of the document or the shadow root that holds the element. */
export function outlineAround(element: Element): Outline {
  const root = element.getRootNode();
  const outline = known.get(root) ?? readOutline(allAround(element, SECTION_TAG));
  known.set(root, outline);
  return outline;
}

/** The section that an address in the page names, as in `#costs`. */
export function sectionAt(element: Element, href: string): OutlineEntry | undefined {
  return [...outlineAround(element).values()].find(({ section }) => [`#${section.id}`, `#${encodeURIComponent(section.id)}`].includes(href));
}

/** Gives a section without an id one made from its heading, so that links and the table of contents can go to it. */
export function nameSection(section: SectionElement): void {
  if (section.id !== '') {
    return;
  }
  const words = section.heading.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? ['section'];
  const name = words.join('-');
  const taken = new Set(allAround(section, '[id]').map((element) => element.id));
  let id = name;
  for (let copy = 2; taken.has(id); copy += 1) {
    id = `${name}-${copy}`;
  }
  section.id = id;
  outlineChanged();
}
