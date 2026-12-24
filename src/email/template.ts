// Fills an email template with data. The syntax is a small subset of Mustache:
//   {{name}}            value, HTML-escaped. A missing name, a list and an object are errors. {{.}} is the current item.
//   {{{name}}}          value, not escaped
//   {{a.b}}             a nested value
//   {{#if name}}...{{else}}...{{/if}}      shown when the value is not false, empty, null, or undefined
//   {{#unless name}}...{{/unless}}
//   {{#with name}}...{{/with}}             names inside look in the value first
//   {{#each name}}...{{/each}}             repeated for each item; names inside look in the item first.
//                                          Inside, @first and @last are true for the first and last item

type SectionKind = 'root' | 'if' | 'unless' | 'each' | 'with';
interface TextNode {
  readonly type: 'text';
  readonly value: string;
}
interface ValueNode {
  readonly type: 'var' | 'raw';
  readonly name: string;
}
interface SectionNode {
  readonly type: SectionKind;
  readonly name: string;
  readonly children: TemplateNode[];
  readonly otherwise: TemplateNode[];
  inElse: boolean;
}
type TemplateNode = TextNode | ValueNode | SectionNode;
/** A value that an email template writes or reads: a text, a number, true or false, nothing, or a list or an object of such values. */
export type EmailValue = string | number | boolean | null | undefined | readonly EmailValue[] | { readonly [name: string]: EmailValue };
type Scopes = readonly EmailValue[];
interface Work {
  readonly node: TemplateNode;
  readonly scopes: Scopes;
}

const SECTION_KINDS: readonly string[] = ['if', 'unless', 'each', 'with'];
const PREHEADER_PAD = '&#8204;&nbsp;'.repeat(90);

const isSectionKind = (kind: string): kind is SectionKind => SECTION_KINDS.includes(kind);
const section = (type: SectionKind, name: string): SectionNode => ({ type, name, children: [], otherwise: [], inElse: false });
// Children after {{else}} belong to `otherwise`.
const target = (node: SectionNode): TemplateNode[] => (node.inElse ? node.otherwise : node.children);
const isRecord = (value: EmailValue): value is Readonly<Record<string, EmailValue>> => value !== null && typeof value === 'object';

// The parenthesis after "var" becomes an entity too, so that no words of a message are taken for a token of the template.
const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/(var)\(/gi, '$1&#40;');

function openSection(body: string, stack: SectionNode[], top: SectionNode): void {
  const [kind = '', ...rest] = body.split(/\s+/);
  if (!isSectionKind(kind)) {
    throw new Error(`Unknown section: ${body}`);
  }
  const node = section(kind, rest.join(' '));
  target(top).push(node);
  stack.push(node);
}

// One tag of the template, put in the tree. `sigil` is #, /, or nothing.
function placeTag(sigil: string, body: string, stack: SectionNode[], top: SectionNode): void {
  if (sigil === '#') {
    openSection(body, stack, top);
  } else if (sigil === '/') {
    if (stack.length === 1) {
      throw new Error(`Unexpected {{/${body}}}`);
    }
    if (top.type !== body) {
      throw new Error(`{{/${body}}} closes {{#${top.type}}}`);
    }
    stack.pop();
  } else if (body === 'else') {
    if (top.type !== 'if') {
      throw new Error('{{else}} outside {{#if}}');
    }
    top.inElse = true;
  } else {
    target(top).push({ type: 'var', name: body });
  }
}

// A tag, with everything between its braces. The spaces are taken off afterwards: a pattern that also looks for them tries every way to share
// them out, which takes seconds on a tag that is never closed.
const TAG = /\{\{\{([^}]+)\}\}\}|\{\{([^}]*)\}\}/g;

// The sign of a tag, # or / or nothing, and the words after it.
function tagParts(inside: string): readonly [sigil: string, body: string] {
  const words = inside.trim();
  const sigil = words.startsWith('#') || words.startsWith('/') ? words.charAt(0) : '';
  return [sigil, words.slice(sigil.length).trimStart()];
}

function parse(source: string): SectionNode {
  const root = section('root', '');
  const stack: SectionNode[] = [root];
  let last = 0;
  for (const match of source.matchAll(TAG)) {
    const top = stack[stack.length - 1] ?? root;
    if (match.index > last) {
      target(top).push({ type: 'text', value: source.slice(last, match.index) });
    }
    last = match.index + match[0].length;
    if (match[1] !== undefined) {
      target(top).push({ type: 'raw', name: match[1].trim() });
    } else {
      placeTag(...tagParts(match[2] ?? ''), stack, top);
    }
  }
  const open = stack[stack.length - 1] ?? root;
  if (stack.length !== 1) {
    throw new Error(`Unclosed {{#${open.type}}}`);
  }
  if (last < source.length) {
    root.children.push({ type: 'text', value: source.slice(last) });
  }
  return root;
}

function nested(value: EmailValue, parts: readonly string[]): EmailValue {
  let current = value;
  for (const part of parts) {
    current = isRecord(current) ? current[part] : undefined;
  }
  return current;
}

function lookup(name: string, scopes: Scopes): EmailValue {
  if (name === '.') {
    return scopes[scopes.length - 1];
  }
  const [first = '', ...rest] = name.split('.');
  for (let i = scopes.length - 1; i >= 0; i--) {
    const scope = scopes[i];
    if (isRecord(scope) && first in scope) {
      return nested(scope[first], rest);
    }
  }
  return undefined;
}

const truthy = (value: EmailValue): boolean =>
  !(value === undefined || value === null || value === false || value === '' || (Array.isArray(value) && value.length === 0));

function valueText(node: ValueNode, scopes: Scopes): string {
  const value = lookup(node.name, scopes);
  if (value === undefined || value === null) {
    throw new Error(`Template value is missing: ${node.name}`);
  }
  if (typeof value === 'object') {
    throw new Error(`Template value is a list or an object, not a text: ${node.name}`);
  }
  return node.type === 'raw' ? String(value) : escapeHtml(String(value));
}

const withScope = (nodes: readonly TemplateNode[], scopes: Scopes): Work[] => nodes.map((node) => ({ node, scopes }));

function eachWork(node: SectionNode, scopes: Scopes): Work[] {
  const list = lookup(node.name, scopes);
  if (!Array.isArray(list)) {
    return [];
  }
  return list.flatMap((item: EmailValue, i) => {
    const scope = isRecord(item) ? { ...item, '@first': i === 0, '@last': i === list.length - 1 } : item;
    return withScope(node.children, [...scopes, scope]);
  });
}

// What a section puts in the output: its own children, with the scopes they see, in order.
function sectionWork(node: SectionNode, scopes: Scopes): Work[] {
  const value = lookup(node.name, scopes);
  switch (node.type) {
    case 'if':
      return withScope(truthy(value) ? node.children : node.otherwise, scopes);
    case 'unless':
      return withScope(truthy(value) ? [] : node.children, scopes);
    case 'with':
      return truthy(value) ? withScope(node.children, [...scopes, value]) : [];
    case 'each':
      return eachWork(node, scopes);
    default:
      return withScope(node.children, scopes);
  }
}

function render(root: SectionNode, scopes: Scopes): string {
  const out: string[] = [];
  const todo: Work[] = [{ node: root, scopes }];
  for (let work = todo.pop(); work !== undefined; work = todo.pop()) {
    const { node } = work;
    if (node.type === 'text') {
      out.push(node.value);
    } else if ('children' in node) {
      todo.push(...sectionWork(node, work.scopes).toReversed());
    } else {
      out.push(valueText(node, work.scopes));
    }
  }
  return out.join('');
}

/** The template `source` filled with `data`. A name of the template that the data lacks is an error. */
export const renderTemplate = (source: string, data: EmailValue): string => render(parse(source), [{ preheaderPad: PREHEADER_PAD }, data]);
