// The settings of a component under the names that SolidJS knows. SolidJS hears an event of a web component as `on:cf-close`. The application writes
// `onCfClose`, as in the other frameworks.

const capital = (word: string): string => word.charAt(0).toUpperCase() + word.slice(1);
const dashed = (name: string): string => name.replace(/(?!^)([A-Z])/gu, '-$1').toLowerCase();

/** The settings with each event of the library under the name that SolidJS hears. A setting is read when SolidJS reads it, so it stays reactive. */
export function inSolid<Settings extends object>(settings: Settings, tag: string): Settings {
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
