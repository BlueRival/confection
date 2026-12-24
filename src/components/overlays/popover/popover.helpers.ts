// Helpers of the popover: the length conversion.

// Converts a computed length in px or rem to px.
export const toPixels = (text: string): number => {
  const value = Number.parseFloat(text);
  return text.trim().endsWith('rem') ? value * Number.parseFloat(getComputedStyle(document.documentElement).fontSize) : value;
};
