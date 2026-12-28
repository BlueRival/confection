/** The element that the selector finds: in the root that holds the host first, then in the document. */
export function elementFor(host: HTMLElement, selector: string): Element | null {
  const root = host.getRootNode();
  const local = root instanceof ShadowRoot ? root.querySelector(selector) : null;
  return local ?? document.querySelector(selector);
}
