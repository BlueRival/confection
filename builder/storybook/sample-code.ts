// The code of a sample as a person would write it in a page of HTML: the element with its settings as attributes, its content, and a script for the settings
// that an attribute cannot hold. Decided here, without a page.
import type { SampleAction, SampleValue } from '../../spec-support/sample.ts';
import { formatHtml } from './format-html.ts';

/** The settings of an element by name. */
export type Settings = Readonly<Record<string, SampleValue | undefined>>;

/** What is known of a component: the attribute of each setting that has one, and the default of each setting that has one. */
export interface KnownComponent {
  readonly attributes: Readonly<Record<string, string>>;
  readonly defaults: Settings;
}

/** A sample as its controls hold it. With no tag the HTML is all of it. */
export interface ShownSample {
  readonly tag?: string | undefined;
  readonly settings: Settings;
  readonly html: string;
  /** The settings of components in the HTML, by the value of their attribute data-inner. */
  readonly inner: Readonly<Record<string, Settings>>;
  /** What its parts do to each other. */
  readonly actions?: readonly SampleAction[] | undefined;
}

const same = (a: SampleValue | undefined, b: SampleValue | undefined): boolean => JSON.stringify(a) === JSON.stringify(b);
const escaped = (text: string): string => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;');

function attributeText(name: string, value: SampleValue): string {
  return value === true ? ` ${name}` : ` ${name}="${escaped(typeof value === 'string' ? value : JSON.stringify(value))}"`;
}

const assignments = (element: string, settings: readonly (readonly [string, SampleValue | undefined])[]): readonly string[] =>
  settings.map(([name, value]) => `${element}.${name} = ${JSON.stringify(value, null, 2)};`);

// A form that is sent would load another page, so the script keeps the page.
function listener({ from, on, does, to }: SampleAction): string {
  const call = `document.querySelector('#${to}').${does}();`;
  const body = on === 'submit' ? `(event) => {\n  event.preventDefault();\n  ${call}\n}` : `() => {\n  ${call}\n}`;
  return `document.querySelector('#${from}').addEventListener('${on}', ${body});`;
}

/** The code of a sample. A setting that has its default is left out. */
export function sampleCode({ tag, settings, html, inner, actions = [] }: ShownSample, { attributes, defaults }: KnownComponent): string {
  const set = Object.entries(settings).filter(([name, value]) => value !== undefined && !same(value, defaults[name]));
  const inTag = set.flatMap(([name, value]) => {
    const attribute = attributes[name];
    return attribute === undefined || value === undefined || value === null || typeof value === 'object' ? [] : [attributeText(attribute, value)];
  });
  const inScript = set.filter(([name, value]) => attributes[name] === undefined || typeof value === 'object');
  const script = [
    ...(tag === undefined ? [] : assignments(`document.querySelector('${tag}')`, inScript)),
    ...Object.entries(inner).flatMap(([name, values]) => assignments(`document.querySelector('[data-inner="${name}"]')`, Object.entries(values))),
    ...actions.map(listener),
  ];
  return [
    formatHtml(tag === undefined ? html : `<${tag}${inTag.join('')}>${html}</${tag}>`),
    ...(script.length > 0 ? ['', '<script type="module">', ...script.map((line) => line.replaceAll(/^/gmu, '  ')), '</script>'] : []),
  ].join('\n');
}
