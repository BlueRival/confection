// An element of a page may carry values that a script of the application set before the library registered it. When the element becomes a component, the
// constructors of the component and of its base classes write their defaults over those values. This edit of Stencil's runtime reads them in the
// constructor of the class under all components, which runs before any default is written, and gives them back when the element is connected. Stencil
// then takes them over like any value that an element has at that time. The edit is in the runtime, so it holds for every way to register a component and
// wherever its element is.
//
// The class takes the place of HTMLElement in the code of the components. So it says of every element of the page that it is an instance, as HTMLElement
// does. The classes of the components inherit the function and answer for themselves.

const BASE = 'var H = win.HTMLElement || class {\n};';
const KEEPING_BASE = `var earlyValues = new WeakMap();
var NativeElement = win.HTMLElement || class {};
var H = class Kept extends NativeElement {
  constructor() {
    super();
    const values = Object.entries(this);
    if (values.length > 0) earlyValues.set(this, values);
  }
  static [Symbol.hasInstance](one) {
    return this === Kept ? one instanceof NativeElement : Function.prototype[Symbol.hasInstance].call(this, one);
  }
};`;

const CONNECTED = 'registerHost(this, cmpMeta);\n      },\n      connectedCallback() {';
// A setting has one of the bits of 31 in its flags. Other values on an element, such as those a framework keeps there, are left alone.
const GIVE_BACK = `
        for (const [name, value] of earlyValues.get(this) ?? []) if (cmpMeta.$members$?.[name]?.[0] & 31) this[name] = value;
        earlyValues.delete(this);`;

function replaceOnce(text: string, part: string, by: string): string {
  if (text.split(part).length !== 2) {
    throw new Error(`The runtime of Stencil has changed. This part is expected in it once:\n${part}`);
  }
  return text.replace(part, () => by);
}

/** The runtime of Stencil, with the values kept that an element had before it became a component. */
export const keepEarlyValues = (runtime: string): string => replaceOnce(replaceOnce(runtime, BASE, KEEPING_BASE), CONNECTED, CONNECTED + GIVE_BACK);
