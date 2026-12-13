// Helpers of the popover: the length conversion.

// Converts a computed length in px or rem to px.
export const toPixels = (text: string): number => {
  const value = parseFloat(text);
  return text.trim().endsWith('rem') ? value * parseFloat(getComputedStyle(document.documentElement).fontSize) : value;
};
