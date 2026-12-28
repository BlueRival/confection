import type { ButtonChoice } from '../../../shared/setting-types';
import type { DropdownMenuItem } from '../../../shared/dropdown-menu/dropdown-menu.types';
import { isEnabled } from '../../../shared/focusable';

const BUTTONS = 'button, a[href], cf-button';
const TEXT_FIELDS = 'input:not([type="checkbox"], [type="radio"], [type="range"], [type="button"]), textarea, [contenteditable]';
const POPUPS = '[role="menu"], [role="listbox"], [role="dialog"]';

/** One thing that stands in the bar: a control, a group of buttons, or a line between them. */
export interface Unit {
  readonly width: number;
  readonly kind: 'fixed' | 'movable' | 'line';
}

/** The width that the bar has, the space between two things in it, and the width of the button of the menu. */
export interface Room {
  readonly width: number;
  readonly gap: number;
  readonly more: number;
}

const isGroup = (element: Element): boolean => element.localName === 'cf-button-group' || element.getAttribute('role') === 'group';

/** The controls of something in the bar: the ones in a group, or the control itself. A line is no control. */
export const controlsIn = (element: Element): HTMLElement[] => {
  if (element.localName === 'hr') {
    return [];
  }
  return (isGroup(element) ? [...element.children] : [element]).filter((one): one is HTMLElement => one instanceof HTMLElement);
};

/** What the bar can do with something in it. Only buttons can become items of a menu, and a group stays whole. */
export const kindOf = (element: Element): Unit['kind'] => {
  if (element.localName === 'hr') {
    return 'line';
  }
  const controls = controlsIn(element);
  return controls.length > 0 && controls.every((control) => control.matches(BUTTONS)) ? 'movable' : 'fixed';
};

// The lines that have nothing to part: at an end of the bar, or beside another line.
const idleLines = (units: readonly Unit[], moved: ReadonlySet<number>): number[] => {
  const idle: number[] = [];
  let open: number | null = null;
  let hasBefore = false;
  for (const [index, { kind }] of units.entries()) {
    if (kind === 'line') {
      if (hasBefore && open === null) {
        open = index;
      } else {
        idle.push(index);
      }
    } else if (!moved.has(index)) {
      hasBefore = true;
      open = null;
    }
  }
  return open === null ? idle : [...idle, open];
};

const widthOf = (units: readonly Unit[], hidden: ReadonlySet<number>, room: Room, hasMenu: boolean): number => {
  const widths = units.filter((_, index) => !hidden.has(index)).map(({ width }) => width);
  const all = hasMenu ? [...widths, room.more] : widths;
  return all.reduce((sum, width) => sum + width, 0) + room.gap * Math.max(0, all.length - 1);
};

/** The places of what the bar does not show: the buttons that have no room, from the end, and the lines that then have nothing to part. */
export const unitsWithoutRoom = (units: readonly Unit[], room: Room): ReadonlySet<number> => {
  const moved = new Set<number>();
  const movable = [...units.keys()].filter((index) => units[index]?.kind === 'movable');
  for (;;) {
    const hidden = new Set([...moved, ...idleLines(units, moved)]);
    const next = widthOf(units, hidden, room, moved.size > 0) > room.width ? movable.pop() : undefined;
    if (next === undefined) {
      return hidden;
    }
    moved.add(next);
  }
};

const labelOf = (button: HTMLElement): string => {
  const label: string | null | undefined = Reflect.get(button, 'label') || button.getAttribute('aria-label');
  return (label || (button.textContent ?? '')).trim();
};

const stateOf = (button: HTMLElement): Pick<DropdownMenuItem, 'type' | 'checked'> => {
  const choice: ButtonChoice | undefined = Reflect.get(button, 'choice');
  if (choice) {
    return { type: choice.selection === 'single' ? 'radio' : 'checkbox', checked: choice.chosen };
  }
  const pressed = Reflect.get(button, 'toggle') ? String(Reflect.get(button, 'pressed')) : button.getAttribute('aria-pressed');
  return pressed === null ? {} : { type: 'checkbox', checked: pressed === 'true' };
};

/** The buttons of the bar as items of a menu, with a line where one part of the bar ends. The value is the place in the list. */
export const menuItemsOf = (parts: ReadonlyArray<readonly HTMLElement[]>): DropdownMenuItem[] => {
  const items: DropdownMenuItem[] = [];
  for (const part of parts) {
    for (const [place, button] of part.entries()) {
      items.push({
        label: labelOf(button),
        value: String(items.length),
        icon: Reflect.get(button, 'iconStart'),
        warning: Reflect.get(button, 'variant') === 'destructive',
        disabled: !isEnabled(button),
        divider: place === 0 && items.length > 0,
        ...stateOf(button),
      });
    }
  }
  return items;
};

/** The way that a key moves along the bar. Null for a key that does not move. */
export type Way = 'next' | 'before' | 'first' | 'last';

/** The way that a key moves in a bar that goes across or down, on a page that reads from the left or from the right. */
export const wayOf = (key: string, isVertical: boolean, isRtl: boolean): Way | null => {
  const [next, before] = isVertical ? ['ArrowDown', 'ArrowUp'] : isRtl ? ['ArrowLeft', 'ArrowRight'] : ['ArrowRight', 'ArrowLeft'];
  const ways: Record<string, Way> = { [next]: 'next', [before]: 'before', Home: 'first', End: 'last' };
  return ways[key] ?? null;
};

// Whether the text cursor still has text on its way. A field that does not tell where its cursor is, such as a number, lets the key go.
const hasTextAhead = (field: Element, way: Way): boolean => {
  if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) {
    return false;
  }
  const { selectionStart: from, selectionEnd: to, value } = field;
  if (from === null || to === null) {
    return false;
  }
  return from !== to || (way === 'next' ? to < value.length : from > 0);
};

/** Whether the control that has the focus needs the key itself: in an open menu or list, or to move in a text. */
export const needsKey = (target: Element, way: Way, isVertical: boolean): boolean => {
  if (target.closest(POPUPS) !== null || target.getAttribute('aria-expanded') === 'true') {
    return true;
  }
  if (way === 'first' || way === 'last') {
    return target.matches(`${TEXT_FIELDS}, select`);
  }
  return target.matches(TEXT_FIELDS) && (!isVertical || target.localName === 'textarea') && hasTextAhead(target, way);
};
