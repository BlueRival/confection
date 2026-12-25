// Makes the elements of the pages that are not a component: the first page, the tokens and the icons.

/** What an element holds: elements and text. A text is never read as HTML. */
export type Content = readonly (Node | string)[];

/** An element with this class and this content. */
export function make(tag: string, className: string, ...content: Content): HTMLElement {
  const element = document.createElement(tag);
  element.className = className;
  element.append(...content);
  return element;
}

/** The same element with these styles set on it. */
export function styled(element: HTMLElement, styles: Readonly<Record<string, string>>): HTMLElement {
  for (const [name, value] of Object.entries(styles)) {
    element.style.setProperty(name, value);
  }
  return element;
}
