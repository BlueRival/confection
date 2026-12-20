// The generated Angular wrappers name each output by a property (`cfClose`) that no event feeds, and list the event's own
// name (`cf-close`) as an output with no property behind it. An Angular template then cannot listen to either. This gives
// each output property the name of its event, so `(cf-close)="..."` in a template hears the event of the tag, typed.

const OUTPUT_LIST = /^ {2}outputs: \[([^\]]*)\],\n/gm;
const OUTPUT_FIELD = /@Output\(\) (\w+) = /g;

const camel = (name: string): string => name.replace(/-([a-z])/g, (_match, letter: string) => letter.toUpperCase());

// The event names in every `outputs: [...]` list of the source, by the property name the generator gave each.
function eventNames(source: string): Map<string, string> {
  const names = new Map<string, string>();
  for (const list of source.matchAll(OUTPUT_LIST)) {
    for (const quoted of (list[1] ?? '').matchAll(/'([^']+)'/g)) {
      const name = quoted[1] ?? '';
      names.set(camel(name), name);
    }
  }
  return names;
}

/** The source of the Angular wrappers with every output named after its event. */
export function namedOutputs(source: string): string {
  const names = eventNames(source);
  const fields = source.replace(OUTPUT_FIELD, (_match, property: string) => {
    const name = names.get(property);
    if (name === undefined) {
      throw new Error(`The Angular wrappers have an output ${property} with no event name`);
    }
    return `@Output('${name}') ${property} = `;
  });
  return fields.replace(OUTPUT_LIST, '');
}
