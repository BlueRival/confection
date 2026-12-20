// The generated React wrappers do not compile, and do not take the right values, for a tag with a setting that has the
// name of a property of every HTML element (such as `hidden` as a list of keys, or `prefix` as a text): the generator
// types the element of the tag as its class, which is then not an HTML element to the type checker, and it types the
// setting as both the HTML attribute and the setting of the tag. This gives every wrapper one type in which a setting of
// the tag takes the place of the HTML attribute of the same name. For a tag with no such setting nothing changes.

const TAG_COMPONENT = `
type TagElement<C> = HTMLElement & Omit<C, keyof HTMLElement>;
type TagComponent<E extends Record<string, EventName | string>, C> = React.FunctionComponent<
  Omit<React.ComponentProps<StencilReactComponent<TagElement<C>, E, C>>, keyof C> & Partial<C>
>;
`;
const RUNTIME_TYPES = /^import type \{ StencilReactComponent, EventName \} from '[^']+';\n/m;
const ANNOTATION = /: StencilReactComponent<\w+Element, (\w+), Components\.(\w+)> = /g;
const CALL = /createComponent<\w+Element, (\w+), Components\.(\w+)>/g;
const ELEMENT_CLASS = /^( +elementClass: \w+Element),$/gm;
const CALL_END = /^\}\);$/gm;

/** The source of the React wrappers in which the settings of a tag come before the HTML attributes of the same name. */
export function htmlElementTypes(source: string): string {
  if (!RUNTIME_TYPES.test(source)) {
    throw new Error('The React wrappers do not import the types of the runtime as expected');
  }
  const annotated = source.replace(ANNOTATION, ': TagComponent<$1, Components.$2> = ');
  if (annotated === source) {
    throw new Error('The React wrappers have no component to type');
  }
  return annotated
    .replace(RUNTIME_TYPES, (line) => line + TAG_COMPONENT)
    .replace(CALL, 'createComponent<TagElement<Components.$2>, $1, Components.$2>')
    .replace(ELEMENT_CLASS, '$1 as never,')
    .replace(CALL_END, '}) as never;');
}
