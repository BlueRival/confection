// The contact sheet at three widths of the window. It holds only the elements that have had a fault at some width, so it stays small, and it is
// checked at every width in every run. When a fault that shows at one width is found in another element, that element gets a line in HAD_A_FAULT.
// The page is loaded wide and then made narrower, because some faults show only when the window changes while the page is open.
import type { Browser, Page } from 'playwright';
import { z } from 'zod';
import { inTab, readFonts } from './load-page.ts';
import type { PageFolders } from './load-page.ts';
import type { SheetSample } from './samples.ts';

/** The widths of the window, in pixels: a desktop, a tablet, and the narrowest phone, widest first. */
export const WIDTHS = [1100, 700, 320] as const;
const HEIGHT = 900;

/** Each element that has had a fault at some width, and what the fault was. */
const HAD_A_FAULT: Readonly<Record<string, string>> = {
  'alert-banner': 'a long action ran off the banner at 320 in a wide font',
  calendar: 'the days ran off the window at 320',
  'card-collection': 'the cards and the search field ran off the window at 320',
  'column-chooser': 'the open panel ran off the side of the window at 320',
  'dropdown-menu': 'a menu open at load ran off the start side of the window at every width',
  'date-picker': 'the open calendar ran off the window at 320',
  'date-range-picker': 'the open calendar ran off the window at 320',
  echart: 'the chart kept its old width when the window became narrower',
  'hover-card': 'a card with a stack in it was a few pixels wide and its text ran off it at every width',
  'keyboard-key': 'the keys of two lines touched at every width in a wide font',
  tooltip: 'a bubble open at load kept the place it was given for another font or another width',
};

// Drawn on the same page for another reason than a fault.
const ALSO_DRAWN: Readonly<Record<string, string>> = {
  'page-title': 'a heading, so that the page shows the heading font of a brand in every engine',
};

/**
 * The samples of the elements that have had a fault, and of the ones that are drawn with them. An element on a list that has no sample is an error,
 * so a renamed element is noticed.
 */
export function samplesWithFaults(samples: readonly SheetSample[]): readonly SheetSample[] {
  const drawn = { ...HAD_A_FAULT, ...ALSO_DRAWN };
  const missing = Object.keys(drawn).filter((element) => !samples.some((sample) => sample.element === element));
  if (missing.length > 0) {
    throw new Error(`No samples of ${missing.join(', ')}, which HAD_A_FAULT and ALSO_DRAWN name`);
  }
  return samples.filter((sample) => sample.element in drawn);
}

const faultsSchema = z.array(z.string());
/** What the page came to: its errors, the font families it drew text in, and for each width what ran off the window or touched. An empty list is a pass. */
export interface WidthReport {
  readonly errors: readonly string[];
  readonly fonts: readonly string[];
  readonly faults: Readonly<Record<string, readonly string[]>>;
}

/** The part of a box that the checks read. */
type Edges = Pick<DOMRect, 'left' | 'right' | 'top' | 'bottom'>;

// Runs in the page. Walks everything each sample draws, and names each part that runs off and each two boxes with a border that touch.
function readFaults(): string[] {
  interface Step {
    readonly part: Element;
    /** Where the part has to stay: its sample, the window for what is placed outside the flow, or the placed part it is in. Null inside a part that scrolls. */
    readonly limit: Pick<Edges, 'left' | 'right'> | null;
  }
  const ROUNDING = 1;
  const nameOf = (part: Element): string => [part.localName, ...[...part.classList].filter((name) => name !== 'hydrated').slice(0, 1)].join('.');
  const below = (part: Element): Element[] => {
    if (part.shadowRoot !== null) {
      return [...part.shadowRoot.children];
    }
    return part instanceof HTMLSlotElement && part.assignedElements().length > 0 ? part.assignedElements() : [...part.children];
  };
  const isPlaced = (part: Element, style: CSSStyleDeclaration): boolean =>
    ['absolute', 'fixed'].includes(style.position) || part.matches(':popover-open');
  const runsOff = (part: Element, style: CSSStyleDeclaration, limit: Step['limit']): boolean => {
    const box = part.getBoundingClientRect();
    // A part of one pixel is there for a screen reader alone.
    if (limit === null || box.width <= 1 || box.height <= 1) {
      return false;
    }
    // The text of a part can be wider than the part itself.
    const right =
      style.overflowX === 'visible' && style.display !== 'inline' && part instanceof HTMLElement
        ? Math.max(box.right, box.left + part.scrollWidth)
        : box.right;
    return box.left < limit.left - ROUNDING || right > limit.right + ROUNDING;
  };
  // What is in a closed part that opens has a place and draws nothing. A part without a box of its own can hold parts that draw.
  const isDrawn = (part: Element, style: CSSStyleDeclaration): boolean =>
    style.display === 'contents' || part.checkVisibility({ visibilityProperty: true });
  const hasBorder = (style: CSSStyleDeclaration): boolean =>
    ['static', 'relative'].includes(style.position) &&
    [style.borderTopWidth, style.borderBottomWidth, style.borderLeftWidth, style.borderTopLeftRadius].every((size) => Number.parseFloat(size) > 0) &&
    style.borderTopColor !== 'rgba(0, 0, 0, 0)';
  const holds = (outer: Edges, inner: Edges): boolean =>
    inner.left >= outer.left - ROUNDING &&
    inner.right <= outer.right + ROUNDING &&
    inner.top >= outer.top - ROUNDING &&
    inner.bottom <= outer.bottom + ROUNDING;
  // Two boxes touch when they share a stretch of one side and no room is left between them.
  const touch = (one: Edges, other: Edges): boolean => {
    const SIDE = 20;
    const ROOM = 3;
    const across = Math.min(one.right, other.right) - Math.max(one.left, other.left);
    const down = Math.min(one.bottom, other.bottom) - Math.max(one.top, other.top);
    return !holds(one, other) && !holds(other, one) && ((across > SIDE && down > -ROOM) || (down > SIDE && across > -ROOM));
  };
  const faultsOf = (section: HTMLElement): string[] => {
    const faults: string[] = [];
    const boxes: { readonly name: string; readonly edges: DOMRect }[] = [];
    const left: Step[] = [...section.children].map((part) => ({ part, limit: section.getBoundingClientRect() }));
    for (let at = left.pop(); at !== undefined; at = left.pop()) {
      const { part } = at;
      const style = getComputedStyle(part);
      if (!isDrawn(part, style)) {
        continue;
      }
      const placed = isPlaced(part, style) && (at.limit !== null || part.matches(':popover-open'));
      const limit = placed ? { left: 0, right: innerWidth } : at.limit;
      if (runsOff(part, style, limit)) {
        faults.push(`${section.title}: ${nameOf(part)} runs off`);
      }
      const edges = part.getBoundingClientRect();
      if (edges.width > 40 && edges.height > 24 && hasBorder(style)) {
        boxes.push({ name: nameOf(part), edges });
      }
      const inside = ['auto', 'scroll'].includes(style.overflowX) ? null : placed ? edges : limit;
      if (!(part instanceof SVGElement)) {
        left.push(...below(part).map((one) => ({ part: one, limit: inside })));
      }
    }
    const pairs = boxes.flatMap((one, index) =>
      boxes
        .slice(index + 1)
        .filter((other) => touch(one.edges, other.edges))
        .map((other) => `${section.title}: ${one.name} touches ${other.name}`),
    );
    return [...faults, ...pairs];
  };
  return [...new Set([...document.querySelectorAll<HTMLElement>('[data-sheet="sample"]')].flatMap(faultsOf))];
}

// Makes the window this wide, and resolves when the page is laid out for it. A component that watches its own size is told of the new one after
// the layout of a frame, before that frame is painted, so what it does is done when the next frame starts.
async function setWidth(page: Page, width: number): Promise<void> {
  await page.setViewportSize({ width, height: HEIGHT });
  await page.waitForFunction((wanted) => innerWidth === wanted, width);
  await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
}

/** Loads the page of these samples in a tab of its own, and reads it at each width. */
export const loadNarrowPage = (browser: Browser, at: PageFolders): Promise<WidthReport> =>
  inTab(browser, { folders: at, tab: { viewport: { width: WIDTHS[0], height: HEIGHT } } }, async (page, errors) => {
    const faults: Record<string, readonly string[]> = {};
    for (const width of WIDTHS) {
      await setWidth(page, width);
      faults[String(width)] = faultsSchema.parse(await page.evaluate(readFaults));
    }
    return { errors, fonts: await readFonts(page), faults };
  });
