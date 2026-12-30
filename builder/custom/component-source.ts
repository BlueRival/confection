// The source of a custom component as the Stencil build reads it, made from its definition and its template. It is the same kind of source as that of a
// component of the library, so every framework, the docs and the component library get it in the same way. Decided here, without a file.
import type { JsonValue } from '../pipeline/schemas.ts';
import type { Definition, Setting } from './definition.ts';
import { placed } from './template-names.ts';
import type { Directives, Placed } from './template-names.ts';
import { partsOf } from './template.ts';
import type { Attribute, Piece } from './template.ts';

/** A custom component, ready to be written. */
export interface Custom {
  /** The name of its folder. */
  readonly id: string;
  readonly prefix: string;
  readonly definition: Definition;
  readonly pieces: readonly Piece[];
  /** The stylesheets, as paths from its folder in the source. */
  readonly sheets: readonly string[];
  readonly hasHandlers: boolean;
}

const quoted = (value: JsonValue | undefined): string => JSON.stringify(value) ?? 'undefined';
const capital = (word: string): string => word.charAt(0).toUpperCase() + word.slice(1);
const camel = (name: string): string => name.replace(/-([a-z0-9])/g, (_whole, letter: string) => letter.toUpperCase());

// The name of an entry of an `each` in the script. It cannot meet a word of JavaScript or a name of the module.
const entry = (name: string): string => `each_${name}`;

// The value that a path leads to. A part that is missing gives nothing, and no error.
function valueAt(path: readonly string[], names: readonly string[]): string {
  const [first = '', ...rest] = path;
  return [names.includes(first) ? entry(first) : `this.${first}`, ...rest].join('?.');
}

/** A text as an expression: a text in quotes, the value itself when it is nothing but one value, or a text with values in it. */
function expression(text: string, names: readonly string[]): string {
  const { parts } = partsOf(text);
  const [only] = parts;
  if (parts.length === 1 && only !== undefined && 'path' in only) {
    return valueAt(only.path, names);
  }
  const pieces = parts.map((part) => ('path' in part ? `(${valueAt(part.path, names)} ?? '')` : quoted(part.words)));
  return pieces.length === 0 ? "''" : pieces.join(' + ');
}

// A component takes a value by the name of its setting, such as iconStart. The attributes that every element has keep their names.
const isOfEveryElement = (name: string): boolean => /^(aria|data)-/.test(name);
const keyOf = (tag: string, name: string): string => (tag.includes('-') && !isOfEveryElement(name) ? camel(name) : name);

function attribute(tag: string, { name, value, isOn }: Attribute, names: readonly string[]): string {
  const given = isOn ? 'true' : expression(value, names);
  // Stencil takes the classes as a map of names that are on.
  return name === 'class' ? `"class": { [${given}]: true }` : `${quoted(keyOf(tag, name))}: ${given}`;
}

function listener({ event, does }: Directives['listeners'][number], names: readonly string[]): string {
  const last = names.at(-1);
  return `${quoted(`on-${event}`)}: (event: Event) => this._act(${quoted(does)}, event${last === undefined ? '' : `, ${entry(last)}`})`;
}

// The start and the end of what repeats an element, as entries of the list that it stands in.
const repeated = ({ each, condition }: Directives, names: readonly string[]): readonly [string, string] =>
  each === undefined
    ? ['', '']
    : [`...(${valueAt(each.list, names.slice(0, -1))} ?? []).${condition === undefined ? 'map' : 'flatMap'}((${entry(each.name)}: any) => `, ')'];

// The start and the end of what draws an element only when a value is on, or off.
const conditional = ({ each, condition }: Directives, names: readonly string[]): readonly [string, string] =>
  condition === undefined
    ? ['', '']
    : [`${each === undefined ? '...' : ''}(${condition.off ? '!' : ''}${valueAt(condition.path, names)} ? [`, '] : [])'];

/** The start of the call that draws an element, and what ends it. */
function openedBy(tag: string, directives: Directives, names: readonly string[]) {
  const { listeners, attributes } = directives;
  const given = [...attributes.map((one) => attribute(tag, one, names)), ...listeners.map((one) => listener(one, names))];
  const [repeat, repeatEnd] = repeated(directives, names);
  const [test, testEnd] = conditional(directives, names);
  return { start: `${repeat}${test}h(${quoted(tag)}, { ${given.join(', ')} }`, end: `)${testEnd}${repeatEnd}` };
}

/** The template as the list that the method render gives. */
function drawing(pieces: readonly Placed[]): string {
  const ends: string[] = [];
  const written = pieces.map(({ piece, names, directives }) => {
    const depth = '  '.repeat(ends.length + 3);
    if (piece.kind === 'close') {
      return `${'  '.repeat(ends.length + 2)}${ends.pop() ?? ''},`;
    }
    if (piece.kind === 'text') {
      return `${depth}${expression(piece.text, names)},`;
    }
    const { start, end } = openedBy(piece.tag, directives ?? { listeners: [], attributes: [] }, names);
    ends.push(end);
    return `${depth}${start},`;
  });
  return written.join('\n');
}

const TYPES: Readonly<Record<string, string>> = { text: 'string', number: 'number', 'true-false': 'boolean', list: 'any[]', data: 'any' };

const typeOf = ({ type, choices }: Setting): string =>
  choices?.map((one) => `'${one.replaceAll("'", String.raw`\'`)}'`).join(' | ') ?? TYPES[type] ?? 'any';

// A text of the definition in a comment of the source, which it must not end.
const comment = (text: string): string => text.replaceAll('*/', '* /').replace(/\s+/g, ' ').trim();

function settingLines([name, setting]: readonly [string, Setting]): string {
  const start = setting.default === undefined && setting.type === 'true-false' ? false : setting.default;
  const isList = setting.type === 'list' || setting.type === 'data';
  const options = isList ? '{ mutable: true }' : '{ mutable: true, reflect: false }';
  return [
    `  /** ${comment(setting.description)} */`,
    `  @Prop(${options}) ${name}${start === undefined ? '?' : ''}: ${typeOf(setting)}${start === undefined ? '' : ` = ${quoted(start)}`};`,
  ].join('\n');
}

const eventName = (name: string): string => `_${camel(name)}Event`;

const eventLines = (prefix: string, [name, description]: readonly [string, string]): string =>
  [
    `  /** ${comment(description)} */`,
    `  @Event({ eventName: '${prefix}-${name}', bubbles: true, composed: true, cancelable: true }) ${eventName(name)}!: EventEmitter<any>;`,
  ].join('\n');

const slotLine = ([name, description]: readonly [string, string]): string => ` * @slot ${name === '' ? '' : `${name} `}- ${comment(description)}`;

const isUsed = (map: object): boolean => Object.keys(map).length > 0;

// The decorators that the component uses. An import that nothing uses is an error of the compile.
function importsOf({ settings, state, events }: Definition): string {
  const names = [
    'Component',
    'Element',
    ...(isUsed(events) ? ['Event'] : []),
    ...(isUsed(settings) ? ['Prop'] : []),
    ...(isUsed(state) ? ['State'] : []),
    'h',
  ];
  const types = isUsed(events) ? "\nimport type { EventEmitter } from '@stencil/core';" : '';
  return `import { ${names.join(', ')} } from '@stencil/core';${types}`;
}

/** The source of the component. */
export function componentSource({ id, prefix, definition, pieces, sheets, hasHandlers }: Custom): string {
  const { description, settings, state, slots, events, stopsEvents } = definition;
  const names = [...Object.keys(settings), ...Object.keys(state)];
  return `${importsOf(definition)}
import { act, valuesOf } from '../../../shared/custom-component';
${hasHandlers ? `import * as handlers from './${id}.handlers';\n` : 'const handlers = {};\n'}
/**
 * ${comment(description)}
 *
${[...Object.entries(slots).map(slotLine), ...(stopsEvents ? [' * @stopsEvents'] : [])].map((line) => `${line}\n`).join('')} */
@Component({ tag: '${prefix}-${id}', styleUrls: ${quoted([...sheets])}, shadow: true })
export class Custom${capital(camel(id))} {
  @Element() _host!: HTMLElement;
${Object.entries(settings).map(settingLines).join('\n')}
${Object.entries(state)
  .map(([name, value]) => `  @State() ${name}: any = ${quoted(value)};`)
  .join('\n')}
${Object.entries(events)
  .map((event) => eventLines(prefix, event))
  .join('\n')}
${stopsEvents ? '  /** Ends the events of the components inside at this one. */\n  get stopsEvents(): boolean {\n    return true;\n  }\n' : ''}
  _component = {
    host: () => this._host,
    values: valuesOf(this, ${quoted(names)}),
    events: { ${Object.keys(events)
      .map((name) => `${quoted(name)}: (detail: any) => this.${eventName(name)}.emit(detail)`)
      .join(', ')} },
    handlers,
  };

  _act(name: string, event?: any, item?: any): any {
    return act(this._component, name, { event, item });
  }

  componentDidLoad() {
    this._act('loaded');
  }

  disconnectedCallback() {
    this._act('removed');
  }

  render() {
    return [
${drawing(placed(pieces))}
    ];
  }
}
`;
}
