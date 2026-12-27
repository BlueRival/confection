/**
 * Whether the buttons of a collapsible group are above the button that shows them. They are on the side of the middle of the window, unless they have no room
 * there and more room on the other side.
 */
export function isAbove(fromBottom: boolean, box: DOMRect, needed: number): boolean {
  const [above, below] = [box.top, window.innerHeight - box.bottom];
  return fromBottom ? needed <= above || above >= below : needed > below && above > below;
}

const moved = new WeakMap<HTMLElement, number>();

/**
 * Makes an element the one that its absolutely positioned children are placed in, unless its own styles do that already. Gives back what undoes it.
 * Two groups in one element share the change, so it is undone when the last of them goes.
 */
export function holdPlace(parent: HTMLElement): () => void {
  const users = moved.get(parent) ?? 0;
  if (users === 0 && getComputedStyle(parent).position !== 'static') {
    return () => undefined;
  }
  moved.set(parent, users + 1);
  parent.style.position = 'relative';
  return () => {
    const left = (moved.get(parent) ?? 1) - 1;
    moved.set(parent, left);
    if (left === 0) {
      parent.style.removeProperty('position');
    }
  };
}
