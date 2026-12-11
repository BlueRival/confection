// Decides where a floating surface opens: below its anchor, or above when there is no room below and more room above,
// and aligned to the anchor's start edge, or its end edge when the surface would run past the right side of the window.
// The surface is absolutely positioned inside a relatively positioned wrapper that the CSS styles.
const GAP = 8;

export interface PopupPlacement {
  above: boolean;
  end: boolean;
}

export const placePopup = (popup: HTMLElement, anchor: Element): PopupPlacement => {
  const box = anchor.getBoundingClientRect();
  const height = popup.offsetHeight + GAP;
  const width = popup.offsetWidth;
  const below = window.innerHeight - box.bottom;
  // An anchor outside the window has no side a person sees, so the surface keeps its usual side, below.
  const seen = box.bottom > 0 && box.top < window.innerHeight;
  const above = seen && height > below && box.top > below;
  const end = box.left + width > window.innerWidth && box.right - width >= 0;
  return { above, end };
};
