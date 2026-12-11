// Decides where a floating surface opens: below its anchor, or above when there is no room below and more room above,
// and aligned to the anchor's start edge, or its end edge when the surface would run past the right side of the window.
// The surface is absolutely positioned inside a relatively positioned wrapper that the CSS styles.
const GAP = 8;

export interface PopupPlacement {
  above: boolean;
  end: boolean;
}

/** Whether any part of the box is in the window. An anchor outside the window has no side a person sees, so a surface keeps its usual side there. */
export const inWindow = (box: DOMRect): boolean => box.bottom > 0 && box.top < window.innerHeight;

/** Whether a surface that needs this height opens above its anchor: the anchor is in the window, there is no room for the surface below, and there is more room above. */
export const opensAbove = (box: DOMRect, needed: number): boolean => {
  const below = window.innerHeight - box.bottom;
  return inWindow(box) && needed > below && box.top > below;
};

export const placePopup = (popup: HTMLElement, anchor: Element): PopupPlacement => {
  const box = anchor.getBoundingClientRect();
  const width = popup.offsetWidth;
  const above = opensAbove(box, popup.offsetHeight + GAP);
  const end = box.left + width > window.innerWidth && box.right - width >= 0;
  return { above, end };
};
