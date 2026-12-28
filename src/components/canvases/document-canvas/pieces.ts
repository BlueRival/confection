// The blocks of a document that can go on on the next sheet, with their pieces: a list with its items, and a block that says so itself, as the table does.
import { restHeight, splitterOf, type SheetBreak, type Splitter } from '../../../shared/sheet-parts';

const itemsOf = (list: Element): HTMLElement[] =>
  Array.from(list.children).filter((child): child is HTMLElement => child instanceof HTMLElement && child.localName === 'li');

/** The items that this file moved to another sheet, with the styles that the page gave them before. */
const moved = new WeakMap<HTMLElement, readonly [string, string]>();

function moveBack(item: HTMLElement): void {
  const own = moved.get(item);
  if (own) {
    [item.style.marginBlockStart, item.style.breakBefore] = own;
    moved.delete(item);
  }
}

// The canvas sets the two properties: on the screen the space reaches the next sheet, and in print the paper ends there and only its margin is left.
function moveOn(item: HTMLElement, rest: number): void {
  moved.set(item, [item.style.marginBlockStart, item.style.breakBefore]);
  item.style.marginBlockStart = `calc(${restHeight(rest)} + var(--_between-sheets))`;
  item.style.breakBefore = 'var(--_sheet-break)';
}

/** A list of `li` elements. The items keep their numbers, because none of them leaves the list. */
function listSplitter(list: Element): Splitter {
  return {
    pieces: () => {
      const items = itemsOf(list);
      items.forEach(moveBack);
      const box = list.getBoundingClientRect();
      const boxes = items.map((item) => item.getBoundingClientRect());
      return {
        lead: (boxes[0]?.top ?? box.top) - box.top,
        repeated: 0,
        list: boxes.map(({ top, bottom }, index) => ({
          height: (index === boxes.length - 1 ? box.bottom : bottom) - top,
          before: top - (boxes[index - 1]?.bottom ?? top),
        })),
      };
    },
    breakBefore: (breaks: readonly SheetBreak[]) => {
      const items = itemsOf(list);
      items.forEach(moveBack);
      breaks.forEach(({ piece, rest }) => {
        const item = items[piece];
        if (item) {
          moveOn(item, rest);
        }
      });
    },
  };
}

/** What splits a block, or undefined for a block that stays whole. */
export const splitterFor = (block: Element): Splitter | undefined =>
  splitterOf(block) ?? (itemsOf(block).length > 0 ? listSplitter(block) : undefined);
