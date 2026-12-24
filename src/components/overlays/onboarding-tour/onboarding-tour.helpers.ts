// Helpers of the onboarding tour: the focused element, the conversion of a computed length, and a box measured from a frame.

// The focused element, looking through shadow roots.
export const deepActiveElement = (): Element | null => {
  let active = document.activeElement;
  while (active?.shadowRoot?.activeElement) {
    active = active.shadowRoot.activeElement;
  }
  return active;
};

// Converts a computed length in px or rem to px.
export const toPixels = (text: string): number => {
  const value = Number.parseFloat(text);
  return text.trim().endsWith('rem') ? value * Number.parseFloat(getComputedStyle(document.documentElement).fontSize) : value;
};

/** Where something is, measured from the top left corner of a frame. */
export interface Box {
  readonly top: number;
  readonly left: number;
  readonly right: number;
  readonly bottom: number;
  readonly width: number;
  readonly height: number;
}

// The place of a box of the window, measured from the corner of the frame instead.
export const within = (frame: DOMRect, box: DOMRect): Box => ({
  top: box.top - frame.top,
  left: box.left - frame.left,
  right: box.right - frame.left,
  bottom: box.bottom - frame.top,
  width: box.width,
  height: box.height,
});
