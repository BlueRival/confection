// The attributes and texts of HTML as React writes them.
import type { Attribute } from './markup.ts';
import { quoted } from './print-value.ts';

// The attributes that React names in another way than HTML, other than by leaving out a hyphen.
const NAMES: Readonly<Record<string, string>> = {
  class: 'className',
  for: 'htmlFor',
  tabindex: 'tabIndex',
  datetime: 'dateTime',
  novalidate: 'noValidate',
  cellpadding: 'cellPadding',
  cellspacing: 'cellSpacing',
  colspan: 'colSpan',
  rowspan: 'rowSpan',
  spellcheck: 'spellCheck',
  autocomplete: 'autoComplete',
  inputmode: 'inputMode',
  readonly: 'readOnly',
  maxlength: 'maxLength',
};
// What a field holds at first. React takes the plain names as what the field holds at all times, which then needs code for each change.
const FIRST_VALUES: Readonly<Record<string, string>> = { value: 'defaultValue', checked: 'defaultChecked' };

const camel = (name: string): string => name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
const jsxName = (name: string, tag: string): string => {
  if (/^(aria|data)-/.test(name)) {
    return name;
  }
  return (tag === 'input' ? FIRST_VALUES[name] : undefined) ?? NAMES[name] ?? camel(name);
};

// The declarations of a style as an object. A semicolon inside brackets is part of a value.
function styleObject(style: string): string {
  const declarations = [...style.matchAll(/\s*([\w-]+)\s*:\s*((?:[^;(]|\([^)]*\))+)/g)].map((found) => {
    const [, name = '', value = ''] = found;
    return `${name.startsWith('--') ? quoted(name) : camel(name)}: ${quoted(value.trim())}`;
  });
  return `{{ ${declarations.join(', ')} }}`;
}

export function jsxAttribute({ name, value }: Attribute, tag: string): string {
  if (value === null) {
    return jsxName(name, tag);
  }
  return name === 'style' ? `style=${styleObject(value)}` : `${jsxName(name, tag)}="${value}"`;
}

/** A text of HTML in JSX, where a brace starts an expression. */
export const jsxText = (text: string): string => text.replace(/[{}]/g, (brace) => `{'${brace}'}`);
