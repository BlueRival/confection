// The settings of a component under the names that SolidJS knows. The application writes `onCfClose`, as in the other frameworks. SolidJS 1 hears an
// event of a web component as `on:cf-close`. SolidJS 2 hears no such event in settings that are spread, and writes each of them as an attribute, so for
// it the events are heard here and the settings of the component are named as properties.

const capital = (word: string): string => word.charAt(0).toUpperCase() + word.slice(1);
const dashed = (name: string): string => name.replace(/(?!^)([A-Z])/gu, '-$1').toLowerCase();

/**
 * The settings for SolidJS 1, with each event of the library under the name that SolidJS 1 hears. A setting is read when SolidJS reads it, so it stays
 * reactive.
 */
export function inSolid1<Settings extends object>(settings: Settings, tag: string): Settings {
  const [prefix = ''] = tag.split('-');
  const [ours, theirs] = [`on${capital(prefix)}`, `on:${prefix}-`];
  const toSolid = (name: string | symbol): string | symbol =>
    typeof name === 'string' && name.startsWith(ours) && /^[A-Z]/u.test(name.slice(ours.length)) ? theirs + dashed(name.slice(ours.length)) : name;
  const fromSolid = (name: string | symbol): string | symbol =>
    typeof name === 'string' && name.startsWith(theirs) ? ours + name.slice(theirs.length).split('-').map(capital).join('') : name;
  return new Proxy(settings, {
    get: (_, name) => Reflect.get(settings, fromSolid(name)),
    has: (_, name) => Reflect.has(settings, fromSolid(name)),
    ownKeys: () => Reflect.ownKeys(settings).map(toSolid),
    getOwnPropertyDescriptor: (_, name) => ({ configurable: true, enumerable: true, get: () => Reflect.get(settings, fromSolid(name)) }),
  });
}

const PROPERTY = 'prop:';
const REF = 'ref';
type Ref = (element: Element) => void;

/** Whether a name is an event of the library with this prefix, such as `onCfClose`. */
const eventOf = (prefix: string): ((name: string | symbol) => name is string) => {
  const ours = `on${capital(prefix)}`;
  return (name): name is string => typeof name === 'string' && name.startsWith(ours) && /^[A-Z]/u.test(name.slice(ours.length));
};

/** Calls the handler that a setting holds now, when it holds one. */
const call = (settings: object, name: string, event: Event): void => {
  const handler = Reflect.get(settings, name);
  if (typeof handler === 'function') {
    Reflect.apply(handler, event.currentTarget, [event]);
  }
};

const fromSolid = (name: string | symbol): string | symbol =>
  typeof name === 'string' && name.startsWith(PROPERTY) ? name.slice(PROPERTY.length) : name;

/**
 * The settings for SolidJS 2. A setting of the component is named as a property (`prop:rows`), because SolidJS 2 would write it as an attribute, which
 * holds no list and has another name (`service-name`). An event of the library is heard on the element itself, through a ref, and the handler is read
 * when the event comes. Where the tag is not registered, as on a server, the names stay as they are. A setting is read when SolidJS reads it, so it
 * stays reactive.
 */
export function inSolid<Settings extends object>(settings: Settings, tag: string): Settings {
  const [prefix = ''] = tag.split('-');
  const isEvent = eventOf(prefix);
  const own: object | undefined = globalThis.customElements?.get(tag)?.prototype;
  const toSolid = (name: string | symbol): string | symbol =>
    typeof name === 'string' && own !== undefined && Object.hasOwn(own, name) ? PROPERTY + name : name;
  const listen: Ref = (element) => {
    for (const name of Reflect.ownKeys(settings).filter(isEvent)) {
      const heard = `${prefix}-${dashed(name.slice(prefix.length + 2))}`;
      element.addEventListener(heard, (event) => call(settings, name, event));
    }
  };
  const read = (name: string | symbol) => {
    const given = Reflect.get(settings, fromSolid(name));
    return name === REF ? [listen, given].flat().filter((ref) => typeof ref === 'function') : given;
  };
  const shown = (name: string | symbol): boolean => name === REF || (!isEvent(name) && toSolid(fromSolid(name)) === name);
  return new Proxy(settings, {
    get: (_, name) => read(name),
    has: (_, name) => shown(name) && (name === REF || Reflect.has(settings, fromSolid(name))),
    ownKeys: () => [
      ...new Set([
        ...Reflect.ownKeys(settings)
          .filter((name) => !isEvent(name))
          .map(toSolid),
        REF,
      ]),
    ],
    getOwnPropertyDescriptor: (_, name) => ({ configurable: true, enumerable: true, get: () => read(name) }),
  });
}
