// The presses that close a popup: those outside it. A press in the page is an event of the page. A press inside a frame of the page is an event of
// that frame alone: the page only learns that the focus went into the frame, so that is read here as a press on the frame.
import { deepActiveElement } from './focus';

/** What a press went through, from the pressed element outward to the page. */
export type PressPath = readonly EventTarget[];

/** What holds a node on the page: the slot that shows it, the element that has its shadow root, or its parent. */
function holderOf(node: Node): Node | null {
  const slot = node instanceof Element ? node.assignedSlot : null;
  if (slot) {
    return slot;
  }
  return node instanceof ShadowRoot ? node.host : node.parentNode;
}

/** An element and all that holds it, through slots and shadow roots out to the page, as an event from that element lists them. */
export function pathFrom(start: Node): PressPath {
  const path: Node[] = [];
  let node: Node | null = start;
  while (node) {
    path.push(node);
    node = holderOf(node);
  }
  return path;
}

/**
 * Tells `pressed` of every press on the page, with its path, until the function that this returns is called. A press inside a frame of the page
 * counts as a press on the frame. A component closes its popup for a path without itself.
 */
export function watchPresses(pressed: (path: PressPath) => void): () => void {
  const onPointer = (event: Event): void => pressed(event.composedPath());
  let watching = true;
  // The window loses the focus to another window too, and then the focused element is not a frame. Firefox names the frame as the focused element
  // only after the event, so the look at it waits for the next task.
  const onBlur = (): void => {
    setTimeout(() => {
      const focused = deepActiveElement();
      if (watching && focused instanceof HTMLIFrameElement) {
        pressed(pathFrom(focused));
      }
    }, 0);
  };
  document.addEventListener('pointerdown', onPointer, true);
  window.addEventListener('blur', onBlur);
  return () => {
    watching = false;
    document.removeEventListener('pointerdown', onPointer, true);
    window.removeEventListener('blur', onBlur);
  };
}
