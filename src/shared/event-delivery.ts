// How every event of the library travels. The build puts `deliver` into Stencil's runtime (builder/builders/register/event-delivery.ts), which calls it for
// each event that a component declares, so no component does any of this itself.
//
// An event goes up from its component through the components of the library around it, and ends at the first one that stops events, or at the outermost.
// The page above that never receives it. `event.source` is the component that the person used, down to the smallest one: the button in a dialog, for
// the event that says that the dialog closed.

/** The name of the setting of a component class that ends the events from inside at that component. */
export const STOPS_EVENTS = 'stopsEvents';

// Every component has this function, which Stencil gives it when it is made.
const isComponent = (one: EventTarget | null | undefined): one is HTMLElement => one instanceof Element && '__stencil__getHostRef' in one;

// The element an event goes to next: the slot that shows the element, the element around it, or the host of its shadow root.
const above = (one: Node): Node | null =>
  (one instanceof Element ? one.assignedSlot : null) ?? one.parentNode ?? (one instanceof ShadowRoot ? one.host : null);

/** The smallest component that holds the element, which may be the element itself. */
export function componentAt(one: EventTarget | null): HTMLElement | null {
  for (let at = one instanceof Node ? one : null; at !== null; at = above(at)) {
    if (isComponent(at)) {
      return at;
    }
  }
  return null;
}

// The events that each component declares, by name.
const declared = new WeakMap<Element, Set<string>>();

/** Notes that a component declares an event. Stencil's runtime calls it when it makes the component. */
export function declares(host: Element, name: string): void {
  const names = declared.get(host) ?? new Set();
  names.add(name);
  declared.set(host, names);
}

// What a person does to the smallest component. A component around it does not send these again, so they pass.
const PASSES = /-(click|key-down|key-up|focus|blur)$/;

// A component speaks for the parts that it draws. A filter bar says that the filters changed, so the change of the list box inside it ends in its shadow
// root, and the page hears one event and not two. What the page puts between the tags of a component is no part of it.
const speaksFor = (root: ShadowRoot, name: string): boolean => !PASSES.test(name) && Boolean(declared.get(root.host)?.has(name));

// The shadow roots that the component is drawn in: the one that holds it, the one that holds the host of that one, and so on. The way of an event also
// leads through the shadow roots whose slots show the component, and those did not draw it.
function drawnIn(host: Element): ReadonlySet<Node> {
  const roots = new Set<Node>();
  for (let root = host.getRootNode(); root instanceof ShadowRoot; root = root.host.getRootNode()) {
    roots.add(root);
  }
  return roots;
}

const stopsEvents = (one: Node): boolean => Reflect.get(one, STOPS_EVENTS) === true;

// The events of the parts that a component draws end inside it when it stops events, so it is heard with its own events alone. An event of what the page put
// between its tags ends at the component itself, where the page can hear it.
const stops = (one: Node, name: string, drawn: ReadonlySet<Node>): boolean =>
  one instanceof ShadowRoot ? drawn.has(one) && (stopsEvents(one.host) || speaksFor(one, name)) : stopsEvents(one);

/** Where an event of this component ends: at the first component around it that stops events or speaks for it, or at the outermost one. */
export function endOf(host: Element, name: string): Node {
  const drawn = drawnIn(host);
  let end: Node = host;
  for (let at = above(host); at !== null; at = above(at)) {
    if (stops(at, name, drawn)) {
      return at;
    }
    if (isComponent(at)) {
      end = at;
    }
  }
  return end;
}

// The acts of a person that make components send events.
const ACTS = ['click', 'keydown', 'keyup', 'input', 'change', 'focusin', 'focusout', 'pointerdown', 'pointerup', 'submit'];
const watched = new WeakSet<Window>();
// What the person acts on now: every element from there up. Empty when nobody acts.
let acting: readonly EventTarget[] = [];

const forget = (): void => {
  acting = [];
};

// An act can move the focus, or make a component send a browser event of its own. Neither is another act of the person.
const isFollowUp = ({ isTrusted, type }: Event): boolean => acting.length > 0 && (!isTrusted || type.startsWith('focus'));

const remember = (event: Event): void => {
  if (!isFollowUp(event)) {
    acting = event.composedPath();
  }
  // After the listeners of this event have run, which a promise would not wait for.
  setTimeout(forget);
};

function watch(page: Window | null): void {
  if (page === null || watched.has(page)) {
    return;
  }
  watched.add(page);
  ACTS.forEach((name) => page.addEventListener(name, remember, { capture: true, passive: true }));
}

// The smallest component that the person acts on, when it is this component or inside it. Otherwise the component itself: a script made it send the event.
const sourceOf = (host: Element): Element => (acting.includes(host) ? (acting.find(isComponent) ?? host) : host);

/** Sends an event from a component, with its source, up to where its way ends. */
export function deliver(host: Element, event: Event): void {
  watch(host.ownerDocument.defaultView);
  Object.defineProperty(event, 'source', { value: sourceOf(host), enumerable: true });
  const end = endOf(host, event.type);
  const stop = (sent: Event): void => {
    if (sent === event) {
      sent.stopPropagation();
    }
  };
  // It is the last listener there, so every other one has heard the event.
  end.addEventListener(event.type, stop);
  host.dispatchEvent(event);
  end.removeEventListener(event.type, stop);
}
