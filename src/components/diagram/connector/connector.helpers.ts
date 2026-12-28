// What a connector reads from the page: where its ends are, which sides are meant, and what the ends are called.
import { SIDES } from './connector.route';
import type { Edges, Side } from './connector.route';

export type NamedSide = 'auto' | 'top' | 'end' | 'bottom' | 'start';

/** The edges of an element, measured from the corner of the area that the connector draws in. A drawing that is scaled as a whole keeps its own measure. */
export const edgesIn = (area: HTMLElement, element: Element): Edges => {
  const [outer, inner] = [area.getBoundingClientRect(), element.getBoundingClientRect()];
  const scale = area.offsetWidth > 0 && outer.width > 0 ? outer.width / area.offsetWidth : 1;
  return {
    left: Math.round((inner.left - outer.left) / scale),
    top: Math.round((inner.top - outer.top) / scale),
    right: Math.round((inner.right - outer.left) / scale),
    bottom: Math.round((inner.bottom - outer.top) / scale),
  };
};

/** The sides of the box that a setting allows: every side, or the one that is named by the direction of the text. */
export const sidesOf = (side: NamedSide, isRightToLeft: boolean): readonly Side[] => {
  if (side === 'auto') {
    return SIDES;
  }
  const [start, end] = isRightToLeft ? (['right', 'left'] as const) : (['left', 'right'] as const);
  return [{ top: 'top', end, bottom: 'bottom', start } as const].map((sides) => sides[side]);
};

const NAMED: readonly NamedSide[] = ['auto', 'top', 'end', 'bottom', 'start'];

/** The sides that a canvas gives its connectors, as the two words of a custom property. A connector outside a canvas picks its sides. */
export const usualSides = (text: string): readonly [NamedSide, NamedSide] => {
  const [from, to] = text
    .trim()
    .split(/\s+/)
    .map((word) => NAMED.find((side) => side === word) ?? 'auto');
  return [from ?? 'auto', to ?? 'auto'];
};

/** What an element is called: its accessible name where it has one, its label or heading, else its text. */
export const nameOf = (element: Element | null): string => {
  if (!element) {
    return '';
  }
  const names = [
    element.getAttribute('aria-label'),
    ...['label', 'heading', 'name'].map((name): string | null => setting(element, name)),
    element.textContent,
  ];
  return (names.find((name) => name?.trim()) ?? element.id).replace(/\s+/g, ' ').trim();
};

const setting = (element: Element, name: string): string | null => {
  const value = name in element ? Reflect.get(element, name) : null;
  return typeof value === 'string' ? value : element.getAttribute(name);
};
