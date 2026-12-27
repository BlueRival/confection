// The edges of the window of a sample on the page of a component: a person drags them with a mouse or a finger, or moves them with the arrow keys, and
// the sample in the window follows. The button beside the size puts the window back.
import { make } from './dom.ts';
import { allowed, largest, outset, SMALLEST, stepOf, widthAt } from './window-size.ts';
import type { Place, Size } from './window-size.ts';

type Edge = 'width' | 'height' | 'both';

/** One window: its frame with the toolbar, and the part of it with the sample. */
interface Window {
  readonly frame: HTMLElement;
  readonly sample: HTMLElement;
}

const placeOf = ({ frame }: Window): Place => ({
  column: frame.parentElement?.clientWidth ?? frame.offsetWidth,
  page: document.documentElement.clientWidth,
});
const sizeOf = ({ frame, sample }: Window): Size => ({ width: frame.offsetWidth, height: sample.offsetHeight });

// An edge is a separator that takes the focus. The corner is for a pointer alone, because each edge has the keys for its own direction.
function edge(kind: Edge, label: string): HTMLElement {
  const element = make('div', `browser-edge browser-edge-${kind}`);
  if (kind === 'both') {
    element.setAttribute('aria-hidden', 'true');
    return element;
  }
  const settings = { role: 'separator', tabindex: '0', 'aria-label': label, 'aria-orientation': kind === 'width' ? 'vertical' : 'horizontal' };
  for (const [name, value] of Object.entries(settings)) {
    element.setAttribute(name, value);
  }
  return element;
}

/** How far the pointer is from the corner of the frame. */
interface Distance {
  readonly right: number;
  readonly below: number;
}

// Calls `move` with how far the corner of the frame has to go, from the moment the pointer is put down on the edge until it is lifted. The place on the
// edge where the pointer took it stays under the pointer. The edge keeps the pointer over a frame.
function onDrag(element: HTMLElement, frame: HTMLElement, move: (distance: Distance) => void): void {
  const fromCorner = ({ clientX, clientY }: PointerEvent): Distance => {
    const { right, bottom } = frame.getBoundingClientRect();
    return { right: clientX - right, below: clientY - bottom };
  };
  let taken: Distance = { right: 0, below: 0 };
  element.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    element.focus();
    element.setPointerCapture(event.pointerId);
    taken = fromCorner(event);
  });
  element.addEventListener('pointermove', (event) => {
    if (element.hasPointerCapture(event.pointerId)) {
      const now = fromCorner(event);
      move({ right: now.right - taken.right, below: now.below - taken.below });
    }
  });
}

// The styles of a window that has a size of its own.
const FRAME_STYLES = ['inline-size', 'margin-inline-start'];

function resize(window: Window, wanted: Size): void {
  const place = placeOf(window);
  const { width, height } = allowed(wanted, place);
  window.frame.dataset['window'] = 'sized';
  window.frame.style.setProperty('inline-size', `${width}px`);
  window.frame.style.setProperty('margin-inline-start', `${-outset(width, place)}px`);
  window.sample.style.setProperty('block-size', `${height}px`);
}

function putBack({ frame, sample }: Window): void {
  frame.dataset['window'] = '';
  for (const name of FRAME_STYLES) {
    frame.style.removeProperty(name);
  }
  sample.style.removeProperty('block-size');
}

// The size of a window after its corner went this far in the direction of the edge.
function sizeAfter(window: Window, kind: Edge, { right, below }: Distance): Size {
  const { width, height } = sizeOf(window);
  const place = placeOf(window);
  return {
    width: kind === 'height' ? width : widthAt(width - outset(width, place) + right, place),
    height: kind === 'width' ? height : height + below,
  };
}

function onKeys(element: HTMLElement, side: keyof Size, window: Window): void {
  element.addEventListener('keydown', (event) => {
    const step = stepOf(event.key, event.shiftKey);
    if (step !== undefined && step[side] !== 0) {
      event.preventDefault();
      const { width, height } = sizeOf(window);
      resize(window, { width: width + step.width, height: height + step.height });
    }
  });
}

// Writes the size of a window on its edges, for a screen reader, and returns it as text.
function tell(window: Window, edges: Readonly<Record<keyof Size, HTMLElement>>): string {
  const [size, most] = [sizeOf(window), largest(placeOf(window))];
  for (const side of ['width', 'height'] as const) {
    const values = { now: size[side], min: SMALLEST[side], max: most[side] };
    for (const [name, value] of Object.entries(values)) {
      edges[side].setAttribute(`aria-value${name}`, String(value));
    }
  }
  return `${size.width} x ${size.height}`;
}

function addEdges(window: Window): void {
  const { frame, sample } = window;
  const edges = { width: edge('width', 'Width of the example'), height: edge('height', 'Height of the example'), both: edge('both', '') };
  for (const kind of ['width', 'height', 'both'] as const) {
    onDrag(edges[kind], frame, (distance) => resize(window, sizeAfter(window, kind, distance)));
  }
  onKeys(edges.width, 'width', window);
  onKeys(edges.height, 'height', window);
  const shown = make('span', 'browser-size');
  const reset = make('button', 'browser-reset', 'Reset size');
  reset.addEventListener('click', () => {
    putBack(window);
    edges.width.focus();
  });
  // Not a class: Storybook writes the classes of the frame again whenever it draws it.
  frame.dataset['window'] = '';
  // The bar stands under the sample. Storybook puts the code after it, when a person opens the code.
  frame.append(edges.width, make('div', 'browser-bar', edges.height, edges.both, make('div', 'browser-measure', shown, reset)));
  const watcher = new ResizeObserver(() => {
    shown.textContent = tell(window, edges);
    // The code under the sample is no part of the window, so this edge ends above it.
    edges.width.style.setProperty('block-size', `${sample.offsetTop + sample.offsetHeight}px`);
  });
  watcher.observe(frame);
  watcher.observe(sample);
}

/** Puts edges on every window of a page, also on those that Storybook adds later. Gives back what ends the watch. */
export function watchWindows(page: HTMLElement): () => void {
  const add = (): void => {
    for (const sample of page.querySelectorAll<HTMLElement>('.sbdocs-preview:not([data-window]) .docs-story')) {
      const frame = sample.closest<HTMLElement>('.sbdocs-preview');
      if (frame !== null) {
        addEdges({ frame, sample });
      }
    }
  };
  const watcher = new MutationObserver(add);
  watcher.observe(page, { childList: true, subtree: true });
  add();
  return () => watcher.disconnect();
}
