// The page of a spec file computes no layout: every size is 0 and no element has a place. A test of code that measures the page states the layout here.
import { rendered } from './mount.ts';

const WINDOW = { height: 800, width: 1280 };
const SURFACE_HEIGHT = 300;
const ANCHOR_HEIGHT = 40;

type Restore = () => void;

function define(target: object, name: string, descriptor: PropertyDescriptor): Restore {
  const before = Object.getOwnPropertyDescriptor(target, name);
  Object.defineProperty(target, name, { ...descriptor, configurable: true });
  return () => {
    if (before) {
      Object.defineProperty(target, name, before);
    } else {
      Reflect.deleteProperty(target, name);
    }
  };
}

/**
 * Gives the page a window of 800 by 1280 pixels, a floating surface (the elements of the class) 300 pixels tall, and every other element a box 40 pixels tall whose
 * top edge is at the given distance from the top of the window. Returns the call that takes the layout away.
 */
export function layOut(top: number, surfaceClass: string): Restore {
  const proto = HTMLElement.prototype;
  const restores = [
    define(window, 'innerHeight', { value: WINDOW.height }),
    define(window, 'innerWidth', { value: WINDOW.width }),
    define(proto, 'offsetParent', {
      get(this: HTMLElement) {
        return this.parentElement;
      },
    }),
    define(proto, 'offsetHeight', {
      get(this: HTMLElement) {
        return this.classList.contains(surfaceClass) ? SURFACE_HEIGHT : ANCHOR_HEIGHT;
      },
    }),
    define(proto, 'getBoundingClientRect', { value: () => new DOMRect(16, top, 200, ANCHOR_HEIGHT) }),
  ];
  return () => restores.forEach((restore) => restore());
}

/** Whether an open menu, mounted with its trigger at the given distance from the top of the window, takes the class that opens it above its trigger. */
export async function opensAbove(
  mountOpen: () => Promise<HTMLElement>,
  top: number,
  classes: { readonly surface: string; readonly above: string },
): Promise<boolean> {
  const restore = layOut(top, classes.surface);
  try {
    const host = await mountOpen();
    await rendered();
    return host.shadowRoot?.querySelector(`.${classes.above}`) !== null;
  } finally {
    restore();
  }
}

/** The left edge, the top edge, the width and the height of a box, in pixels. */
export type Place = readonly [left: number, top: number, width: number, height: number];

/**
 * Gives the page a window of 800 by 1280 pixels, or of the given width, and each element the box of the first selector that it matches. An element that no selector
 * names has no size. A test may change `places` while it runs. `restore` takes the layout away.
 */
export function placeBoxes(places: Record<string, Place>, windowWidth = WINDOW.width): { places: Record<string, Place>; restore: Restore } {
  const placeOf = (element: Element): Place => Object.entries(places).find(([selector]) => element.matches(selector))?.[1] ?? [0, 0, 0, 0];
  const proto = HTMLElement.prototype;
  const restores = [
    define(window, 'innerHeight', { value: WINDOW.height }),
    define(window, 'innerWidth', { value: windowWidth }),
    define(document.documentElement, 'clientWidth', { value: windowWidth }),
    define(proto, 'offsetParent', {
      get(this: HTMLElement) {
        return this.parentElement;
      },
    }),
    define(proto, 'offsetTop', {
      get(this: HTMLElement) {
        return placeOf(this)[1] - (this.parentElement ? placeOf(this.parentElement)[1] : 0);
      },
    }),
    define(proto, 'offsetWidth', {
      get(this: HTMLElement) {
        return placeOf(this)[2];
      },
    }),
    define(proto, 'offsetHeight', {
      get(this: HTMLElement) {
        return placeOf(this)[3];
      },
    }),
    define(Element.prototype, 'getBoundingClientRect', {
      value(this: Element) {
        return new DOMRect(...placeOf(this));
      },
    }),
  ];
  return { places, restore: () => restores.forEach((restore) => restore()) };
}
