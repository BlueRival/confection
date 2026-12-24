export const MIN = 20;
export const MAX = 50;
export const DEFAULT = 33;

export const clamp = (n: number): number => Math.min(MAX, Math.max(MIN, n));

// Reads a spacing token as pixels, so the keyboard step equals the token value.
export const tokenPx = (element: Element, name: string): number => {
  const raw = getComputedStyle(element).getPropertyValue(name).trim();
  const root = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
  return raw.endsWith('rem') ? Number.parseFloat(raw) * root : Number.parseFloat(raw);
};

// The control that gets focus back when the panel closes: the nearest button, link, or focusable element of the event path.
export const openerOf = (event: Event): HTMLElement | SVGElement | null => {
  const found = event
    .composedPath()
    .find((node) => (node instanceof HTMLElement || node instanceof SVGElement) && node.matches('button, a[href], [tabindex]'));
  return found instanceof HTMLElement || found instanceof SVGElement ? found : null;
};
