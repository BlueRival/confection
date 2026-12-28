// Draws the components of a page on the server, so the page shows them before any script runs, and also with JavaScript off.

/** The tag around the content of a named slot. Astro takes the attribute `slot` off content that it gives to a component, so the name is kept here. */
export const SLOT_CONTENT = 'astro-slot-content';
const TEXT_NODE = 3;

interface DrawOptions {
  readonly beforeHydrate: (page: Document) => void;
  readonly fullDocument: boolean;
  readonly prettyHtml: boolean;
  readonly removeHtmlComments: boolean;
}
interface Drawn {
  readonly html: string | null;
  readonly diagnostics: ReadonlyArray<{ readonly level: string; readonly messageText: string }>;
}
/** The function of the server module that draws the components in a text of HTML. */
export type Draw = (html: string, options: DrawOptions) => Promise<Drawn>;

// A text cannot have the name of a slot, so it stands in an element that has. The spaces between two elements are nothing to show.
function inSlot(page: Document, node: ChildNode, name: string): Node | null {
  if (node.nodeType !== TEXT_NODE) {
    return node;
  }
  if ((node.textContent ?? '').trim() === '') {
    return null;
  }
  const text = page.createElement('span');
  text.setAttribute('slot', name);
  text.append(node.textContent ?? '');
  return text;
}

/** Puts the content of every named slot straight into its component, each part with the name of the slot. */
export function placeSlots(page: Document): void {
  for (const holder of page.querySelectorAll(SLOT_CONTENT)) {
    const name = holder.getAttribute('name') ?? '';
    for (const element of holder.children) {
      element.setAttribute('slot', name);
    }
    for (const node of Array.from(holder.childNodes)) {
      const part = inSlot(page, node, name);
      if (part !== null) {
        holder.parentNode?.insertBefore(part, holder);
      }
    }
    holder.remove();
  }
}

const isPage = (answer: Response): boolean => (answer.headers.get('content-type') ?? '').includes('text/html');

/** The middleware of Astro that draws the components of every page. Any other answer goes through as it is. */
export const drawWith =
  (draw: Draw) =>
  async (_context: object, next: () => Promise<Response>): Promise<Response> => {
    const answer = await next();
    if (!isPage(answer)) {
      return answer;
    }
    const page = await answer.text();
    const { html, diagnostics } = await draw(page, {
      beforeHydrate: placeSlots,
      fullDocument: /<html[\s>]/iu.test(page),
      prettyHtml: false,
      removeHtmlComments: false,
    });
    const reasons = diagnostics.filter(({ level }) => level === 'error').map(({ messageText }) => messageText);
    if (reasons.length > 0) {
      throw new Error(`The components of this page could not be drawn: ${reasons.join('; ')}`);
    }
    const headers = new Headers(answer.headers);
    headers.delete('content-length');
    return new Response(html, { status: answer.status, statusText: answer.statusText, headers });
  };
