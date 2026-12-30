// The description of the built library, made of what the source says of each item and what the Stencil build says of each component. A component belongs
// to the item whose folder holds its file. Decided here, without a file.
import { z } from 'zod';
import { libraryDescriptionSchema } from '../../boundaries/library-description.ts';
import type { LibraryDescription, SourceItem, SourceItems } from '../../boundaries/library-description.ts';
import type { DocsComponent, DocsProp, StencilDocs, TypeLibrary } from '../../boundaries/stencil-docs.ts';
import { BuilderError } from '../../pipeline/builder-error.ts';
import { typesNamedBy } from './nested-types.ts';
import type { Declarations } from './nested-types.ts';

const oneLine = (text: string): string => text.replace(/\s+/g, ' ').trim();

const folderOf = (component: DocsComponent): string => /(?:^|\/)src\/components\/([^/]+\/[^/]+)\//.exec(component.filePath)?.[1] ?? '';

const jsonText = z.string().transform((text, context) => {
  try {
    return z.json().parse(JSON.parse(text));
  } catch {
    context.addIssue('not JSON');
    return z.NEVER;
  }
});

// The default of a setting as a value. The Stencil build gives the text of the source: a text in quotes, a number, a list, or code that works the value out.
// Of these, code has no value here, and neither has a default of nothing.
function defaultOf(text: string | undefined): z.infer<ReturnType<typeof z.json>> | undefined {
  const quoted = /^'([^'\\]*)'$/.exec(text ?? '')?.[1];
  if (quoted !== undefined) {
    return quoted;
  }
  const asJson = (text ?? '')
    .replace(/([{,]\s*)(\w+):/g, '$1"$2":')
    .replaceAll("'", '"')
    .replace(/,(\s*[\]}])/g, '$1');
  return jsonText.safeParse(asJson).data ?? undefined;
}

// The fixed values of a setting, in the order in which its type lists them. The Stencil build sorts them by name.
function valuesOf(prop: DocsProp, library: TypeLibrary): readonly string[] | undefined {
  // "string & ..." beside fixed values is any other text, such as a name that the application defines. The fixed values are still worth listing.
  const given = prop.values.filter((one) => one.type !== 'undefined' && !one.type?.startsWith('string & '));
  const values = given.flatMap((one) => (one.value === undefined ? [] : [one.value]));
  if (values.length === 0 || values.length < given.length) {
    return undefined;
  }
  const source = [
    prop.complexType.original,
    ...Object.values(prop.complexType.references).map((one) => library[one.id ?? '']?.declaration ?? ''),
  ].join('\n');
  const place = (value: string): number => source.indexOf(`'${value}'`);
  return values.toSorted((a, b) => place(a) - place(b));
}

function propertyOf(prop: DocsProp, library: TypeLibrary) {
  const values = valuesOf(prop, library);
  const standard = defaultOf(prop.default);
  return {
    name: prop.name,
    ...(prop.attr !== undefined && { attribute: prop.attr }),
    type: oneLine(prop.complexType.original),
    ...(values && { values }),
    ...(standard !== undefined && { default: standard }),
    description: oneLine(prop.docs),
  };
}

// The types of the library that a component names, and those that they name.
function typesOf({ props, events, methods }: DocsComponent, library: TypeLibrary, files: Declarations) {
  const references = [...props, ...events, ...methods].flatMap((one) => Object.entries(one.complexType.references));
  const declared = references.flatMap(([name, { id = '' }]) => {
    const declaration = library[id]?.declaration;
    return declaration === undefined ? [] : [{ name, id, declaration }];
  });
  return typesNamedBy(declared, files);
}

const named = ({ name, docs }: { readonly name: string; readonly docs: string }) => ({ name, description: oneLine(docs) });

const componentOf = (component: DocsComponent, library: TypeLibrary, files: Declarations) => ({
  tag: component.tag,
  description: oneLine(component.docs),
  properties: component.props.map((prop) => propertyOf(prop, library)),
  events: component.events.map(({ event, detail, bubbles, cancelable, composed, docs }) => ({
    name: event,
    detail: oneLine(detail),
    bubbles,
    cancelable,
    composed,
    description: oneLine(docs),
  })),
  methods: component.methods.map(({ name, signature, docs }) => ({ name, signature: oneLine(signature), description: oneLine(docs) })),
  slots: component.slots.map(named),
  parts: component.parts.map(named),
  types: typesOf(component, library, files),
  uses: component.dependencies,
  ...(component.docsTags.some(({ name }) => name === 'stopsEvents') && { stopsEvents: true as const }),
});

/** The description of a library with these items, these components and the types of these types files. Stops when one of them has no place or no description. */
export function describeLibrary({ items, ...library }: SourceItems, docs: StencilDocs, files: Declarations): LibraryDescription {
  const byFolder = Map.groupBy(docs.components, folderOf);
  const folders = new Set(items.map(({ category, id }) => `${category}/${id}`));
  const lost = docs.components.filter((component) => !folders.has(folderOf(component))).map((component) => component.tag);
  if (lost.length > 0) {
    throw new BuilderError(`These components are in the folder of no item: ${lost.join(', ')}`);
  }
  const describeItem = (item: SourceItem) => {
    const all = byFolder.get(`${item.category}/${item.id}`) ?? [];
    const isMain = (component: DocsComponent): boolean => component.tag === `${library.prefix}-${item.id}`;
    const components = [...all.filter(isMain), ...all.filter((component) => !isMain(component))].map((component) =>
      componentOf(component, docs.typeLibrary, files),
    );
    const description = components[0]?.description ?? item.description;
    if (description === undefined) {
      throw new BuilderError(`The item ${item.id} has no component and no description in its stylesheet`);
    }
    return { ...item, description, components };
  };
  return libraryDescriptionSchema.parse({ ...library, items: items.map(describeItem) });
}
