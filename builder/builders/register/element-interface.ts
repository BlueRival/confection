// The types of a tag declare its element as the settings of the tag together with an HTML element. For a tag with a
// setting that has the name of a property of every HTML element (such as `hidden` as a list), the two do not agree, and
// the types do not pass a type check. An element in the tag map of a browser must be an HTML element, so here the HTML
// property keeps its type on the element. The settings a page writes on the tag are typed apart and are not changed.

const ELEMENT = /^interface (\w+) extends Components\.(\w+), HTMLElement \{\}$/m;
const GLOBAL_ELEMENT = /^( +interface HTML\w+Element extends )Components\.(\w+), HTMLStencilElement \{$/gm;

/** The types file of one tag, with an element that is an HTML element. */
export function elementInterface(source: string): string {
  return source.replace(ELEMENT, 'interface $1 extends Omit<Components.$2, keyof HTMLElement>, HTMLElement {}');
}

/** The types of all tags, with elements that are HTML elements. */
export function globalElementInterfaces(source: string): string {
  return source.replace(GLOBAL_ELEMENT, '$1Omit<Components.$2, keyof HTMLStencilElement>, HTMLStencilElement {');
}
