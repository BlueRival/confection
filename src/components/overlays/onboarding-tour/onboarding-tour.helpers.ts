// Helpers of the onboarding tour: the focused element, and the conversion of a computed length.

// The focused element, looking through shadow roots.
export const deepActiveElement = (): Element | null => {
  let active = document.activeElement;
  while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
  return active;
};

// Converts a computed length in px or rem to px.
export const toPixels = (text: string): number => {
  const value = parseFloat(text);
  return text.trim().endsWith('rem') ? value * parseFloat(getComputedStyle(document.documentElement).fontSize) : value;
};
