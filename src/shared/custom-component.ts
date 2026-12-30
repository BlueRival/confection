// What a component of an application does when something happens in it: it calls the handler with that name, or sends its own event of that name. The
// builder writes the component from its folder (builder/custom), and the component calls this.

/** A value of a setting or of the state: whatever the application keeps in it. */
type Value = object | string | number | boolean | null | undefined;
type Values = Record<string, Value>;

/** What a handler gets. */
export interface Handling {
  /** What happened in the template. `loaded` and `removed` get none. */
  readonly event?: Event | undefined;
  /** The entry of the innermost `each` around the element. */
  readonly item?: Value;
  /** The settings and the state. A change draws the component again. */
  readonly values: Values;
  /** The element of the component on the page. */
  readonly host: HTMLElement;
  /** Sends an event of the component with its detail. */
  readonly send: (name: string, detail?: Value) => Event;
  /** The first element of the template that the selector finds. */
  readonly find: (selector: string) => Element | null;
}

/** What the component gives. */
export interface Parts {
  readonly host: () => HTMLElement;
  readonly values: Values;
  /** The events that the component declares, each as what sends it. */
  readonly events: Readonly<Record<string, (detail?: Value) => Event>>;
  readonly handlers: Readonly<Record<string, ((given: Handling) => void) | undefined>>;
}

/** The settings and the state of a component as one object, so that a handler has nothing else of the component. */
export function valuesOf(component: object, names: readonly string[]): Values {
  const access = (name: string): PropertyDescriptor => ({
    enumerable: true,
    get: () => Reflect.get(component, name),
    set: (value: Value) => Reflect.set(component, name, value),
  });
  return Object.defineProperties({}, Object.fromEntries(names.map((name) => [name, access(name)])));
}

/** Calls the handler of this name. Without one, sends the event of this name, with the detail of the event that caused it. */
export function act({ host, values, events, handlers }: Parts, name: string, { event, item }: Pick<Handling, 'event' | 'item'>): void {
  const element = host();
  const send = (sent: string, detail?: Value): Event => {
    const emit = events[sent];
    if (emit === undefined) {
      throw new Error(`<${element.localName}> has no event "${sent}" in its component.json`);
    }
    return emit(detail);
  };
  const handler = handlers[name];
  if (handler) {
    handler({ event, item, values, host: element, send, find: (selector) => element.shadowRoot?.querySelector(selector) ?? null });
  } else if (event && events[name]) {
    send(name, item ?? (event instanceof CustomEvent ? event.detail : undefined));
  }
}
