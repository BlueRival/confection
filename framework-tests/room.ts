// The room of a sample on a page of the contact sheet. A sample must hold everything it draws, so that an open menu, calendar, or tooltip does not
// cover the sample beside it. The page uses this to make the room, and the tests use it to check that each sample has it, so both read one rule.

/** How far what a sample draws reaches outside its section, in pixels, on each side. Zero or less is inside. */
export interface Room {
  top: number;
  left: number;
  right: number;
  bottom: number;
}

/**
 * Runs in the page. Measures one section of a sample. What flows below the section counts through its scroll height. What a component places
 * outside the flow, such as an open menu, counts by where it is, because a menu may open upward or toward the start.
 */
export function roomNeeded(section: HTMLElement): Room {
  const box = section.getBoundingClientRect();
  // The margins of the section are part of its room: the page makes the one above taller for what opens upward. At the sides they reach the edges of the window.
  const style = getComputedStyle(section);
  const room = {
    top: box.top - Number.parseFloat(style.marginTop),
    left: box.left - Number.parseFloat(style.marginLeft),
    right: box.right + Number.parseFloat(style.marginRight),
  };
  const need = { top: 0, left: 0, right: 0, bottom: section.scrollHeight - section.clientHeight };
  // A part is in a modal window also when a component passes it through a slot into a window of its own.
  const inModal = (part: Element): boolean => {
    for (let at: Element | null = part; at !== null;) {
      if (at.matches('dialog:modal')) {
        return true;
      }
      const root: Node = at.getRootNode();
      at = at.assignedSlot ?? at.parentElement ?? (root instanceof ShadowRoot ? root.host : null);
    }
    return false;
  };
  // How much of a part shows on the right. A box that scrolls sideways cuts off what is wider than itself, and what is cut off covers nothing. The box
  // cuts a part only where it holds the element that the part is placed against, so a menu that is placed against something outside the box still counts whole.
  const shownRight = (part: Element, right: number): number => {
    if (getComputedStyle(part).position === 'fixed' || part.matches(':popover-open')) {
      return right;
    }
    let shown = right;
    let isHeld = false;
    for (let at: Element | null = part; at !== null && at !== section;) {
      const root: Node = at.getRootNode();
      at = at.assignedSlot ?? at.parentElement ?? (root instanceof ShadowRoot ? root.host : null);
      const around = at === null ? null : getComputedStyle(at);
      isHeld ||= around !== null && around.position !== 'static';
      if (at !== null && isHeld && around !== null && ['auto', 'scroll', 'hidden', 'clip'].includes(around.overflowX)) {
        shown = Math.min(shown, at.getBoundingClientRect().right);
      }
    }
    return shown;
  };
  // Every component inside the section, at any depth: a component may draw its menu through another component inside itself.
  const roots: (HTMLElement | ShadowRoot)[] = [section];
  const open: ParentNode[] = [section];
  for (let from = open.pop(); from !== undefined; from = open.pop()) {
    for (const one of from.querySelectorAll('*')) {
      if (one.shadowRoot === null) {
        continue;
      }
      roots.push(one.shadowRoot);
      open.push(one.shadowRoot);
    }
  }
  // Only what is taken out of the flow can leave the section without making it taller. What a component fixes to the window counts too: the
  // section stands in for the window. A modal window is left out, because the browser draws it over the whole page.
  for (const root of roots) {
    // What a component keeps in motion, such as a spinner or the bar of a progress bar of unknown length, is in a new place in every frame and is
    // no popup. It is left out with everything inside it.
    const moving: Node[] = [];
    for (const motion of root instanceof ShadowRoot ? root.getAnimations() : root.getAnimations({ subtree: true })) {
      const part = motion.effect instanceof KeyframeEffect ? motion.effect.target : null;
      if (part !== null) {
        moving.push(part);
      }
    }
    for (const one of root.querySelectorAll('*')) {
      // An open popover is drawn over the whole page, at its anchor, so it counts like what is placed outside the flow.
      const placed = ['absolute', 'fixed'].includes(getComputedStyle(one).position) || one.matches(':popover-open');
      if (
        !placed ||
        moving.some((part) => part.contains(one)) ||
        !one.checkVisibility({ visibilityProperty: true, opacityProperty: true }) ||
        inModal(one)
      ) {
        continue;
      }
      const at = one.getBoundingClientRect();
      // What a component parks above or beside the page until it has the focus, such as a skip link, cannot be seen and covers nothing.
      if (at.width <= 1 || at.height <= 1 || at.bottom + scrollY < 0 || at.right + scrollX < 0) {
        continue;
      }
      need.top = Math.max(need.top, room.top - at.top);
      need.left = Math.max(need.left, room.left - at.left);
      need.right = Math.max(need.right, shownRight(one, at.right) - room.right);
      need.bottom = Math.max(need.bottom, at.bottom - box.bottom);
    }
  }
  return need;
}

/**
 * Runs in the page. Whether a sample has to grow for a need. A browser lays out in steps of a sixtieth of a pixel or more, and reports places as
 * numbers that are no finer than that far down a long page. So a need below a twentieth of a pixel is what is left of two such numbers, and a
 * sample that grew for it would grow by a whole pixel in one run and not in the next.
 */
export function needsRoom(need: number): boolean {
  return need > 0.05;
}

/** An expression for the page: the titles of the samples that do not hold what they draw. One pixel is allowed for rounding. */
export const SAMPLES_OUT_OF_ROOM = `[...document.querySelectorAll('[data-sheet="sample"]')].filter((one) => Object.values((${roomNeeded.toString()})(one)).some((side) => side > 1)).map((one) => one.title)`;
