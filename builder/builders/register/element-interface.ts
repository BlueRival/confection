// The types file of each tag declares its element as the settings of the tag together with an HTML element. For a tag
// with a setting that has the name of a property of every HTML element, the two do not agree and the file does not
// pass a type check. In this form the setting of the tag takes the place of the HTML property of the same name, which is
// what the element does in a browser.

const ELEMENT = /^interface (\w+) extends Components\.(\w+), HTMLElement \{\}$/m;

/** The types file of one tag, with the settings of the tag before the HTML properties of the same name. */
export function elementInterface(source: string): string {
  return source.replace(ELEMENT, 'interface $1 extends Components.$2, Omit<HTMLElement, keyof Components.$2> {}');
}
