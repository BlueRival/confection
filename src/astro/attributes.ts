// The settings of a component in Astro as attributes of its tag. Astro writes text, so a list or an object is written the way the server module writes
// data, and the component reads it back as the same list or object.

/** What Astro gives a component, by name. */
export type Given = Readonly<Record<string, Json>>;
type Json = string | number | boolean | null | undefined | object;
type Written = string | number | boolean;

/** Writes a list or an object as text that a component reads back. */
export type Write = (value: object) => Written;

function writtenSetting(name: string, value: string | number | boolean | object, write: Write): Written {
  if (typeof value === 'function') {
    throw new TypeError(`"${name}" is a function, which cannot be written into a page. Set it on the element in a script of the page.`);
  }
  if (typeof value === 'object') {
    return write(value);
  }
  // Astro leaves out an attribute that is false, and a setting that is on by default would stay on.
  return value === false ? 'false' : value;
}

/** Makes the function that the components call. `own` has the attribute of each setting of the component; Astro writes everything else itself. */
export const attributesWith =
  (write: Write) =>
  (given: Given, own: Readonly<Record<string, string>>): Record<string, Json> =>
    Object.fromEntries(
      Object.entries(given).flatMap(([name, value]) => {
        const attribute = Object.hasOwn(own, name) ? own[name] : undefined;
        if (attribute === undefined) {
          return [[name, value]];
        }
        return value === undefined || value === null ? [] : [[attribute, writtenSetting(name, value, write)]];
      }),
    );
