// The code that makes a sample, for plain HTML and for each framework: the files that a person copies into an application that has the library.
import type { Sample } from '../../spec-support/sample.ts';
import { constantFor, constantsOf, isList } from './constants.ts';
import type { Constant } from './constants.ts';
import { jsxAttribute, jsxText } from './jsx.ts';
import { printMarkup, writeAttribute } from './markup.ts';
import type { Dialect, OpenTag } from './markup.ts';
import { printValue, quoted } from './print-value.ts';
import { isComponent, readSample } from './sample-code.ts';
import type { Components, SampleToken, Setting } from './sample-code.ts';

/** The folder of the built library in the examples, as the command names it when nobody asks for another name. */
const PACKAGE = 'design-system';

export interface CodeFile {
  readonly name: string;
  /** The language, as the code block of the library names it for its colors. */
  readonly syntax: 'html' | 'javascript' | 'typescript';
  readonly code: string;
}
export const FRAMEWORKS = ['HTML', 'React', 'Vue', 'Angular'] as const;
export type Framework = (typeof FRAMEWORKS)[number];
export type ExampleCode = Readonly<Record<Framework, readonly CodeFile[]>>;

const pascal = (tag: string): string =>
  tag
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
const asIs = (text: string): string => text;
const inAttribute = (text: string): string => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
const kebab = (name: string): string => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

const usedComponents = (tokens: readonly SampleToken[]): string[] =>
  [...new Set(tokens.filter(isComponent).map((token) => pascal(token.tag)))].toSorted();
const importOf = (names: readonly string[], framework: string): string[] =>
  names.length === 0 ? [] : [`import { ${names.join(', ')} } from '${PACKAGE}/${framework}';`];
const declared = (constants: readonly Constant[]): string =>
  constants.map((one) => `const ${one.name} = ${printValue(one.value, one.name.length + 10)};\n`).join('');
/** The parts of a file with an empty line between them. */
const inParts = (...parts: readonly string[]): string =>
  parts
    .map((part) => part.trimEnd())
    .filter((part) => part !== '')
    .join('\n\n');

/** Writes the attributes of a tag, with the settings of a component before the others. */
const attributesWith =
  (setting: (one: Setting) => string | null, attribute: Dialect['attributes']) =>
  (tag: OpenTag): readonly string[] => [...(isComponent(tag) ? tag.settings.map(setting).filter((one) => one !== null) : []), ...attribute(tag)];
const plainAttributes = (tag: OpenTag): string[] => tag.attributes.map(writeAttribute);

// An attribute holds a text, a number, and yes or no. Everything else is set on the element by a script.
const needsScript = ({ property, value }: Setting): boolean => property.attribute === undefined || isList(value) || value === null;
const htmlSetting = (setting: Setting): string | null => {
  if (needsScript(setting)) {
    return null;
  }
  const name = setting.property.attribute ?? '';
  return setting.value === true ? name : `${name}="${inAttribute(String(setting.value))}"`;
};

interface Scripted {
  readonly tokens: readonly SampleToken[];
  readonly script: string;
}
// The script that sets what no attribute can hold. It finds an element by its tag, or by its id when the sample has more than one of the tag.
function scripted(tokens: readonly SampleToken[]): Scripted {
  const seen = new Map<string, number>();
  const scripts: string[] = [];
  const withIds = tokens.map((token) => {
    if (!isComponent(token)) {
      return token;
    }
    const place = (seen.get(token.tag) ?? 0) + 1;
    seen.set(token.tag, place);
    const settings = token.settings.filter(needsScript);
    if (settings.length === 0) {
      return token;
    }
    const [, ...words] = token.tag.split('-');
    const alone = tokens.filter((one) => isComponent(one) && one.tag === token.tag).length === 1;
    const name = `${pascal(words.join('-')).replace(/^./, (letter) => letter.toLowerCase())}${alone ? '' : place}`;
    const given = token.attributes.find((attribute) => attribute.name === 'id')?.value ?? null;
    const id = given ?? `${words.join('-')}-${place}`;
    const lines = settings.map(({ property, value }) => `${name}.${property.name} = ${printValue(value, name.length + property.name.length + 5)};\n`);
    scripts.push(`const ${name} = document.querySelector('${alone ? token.tag : `#${id}`}');\n${lines.join('')}`);
    return alone || given !== null ? token : { ...token, attributes: [{ name: 'id', value: id }, ...token.attributes] };
  });
  return { tokens: withIds, script: inParts(...scripts) };
}

function htmlFiles(source: readonly SampleToken[]): CodeFile[] {
  const { tokens, script } = scripted(source);
  const dialect: Dialect = { tag: asIs, attributes: attributesWith(htmlSetting, plainAttributes), text: asIs, voidEnd: '>' };
  const markup: CodeFile = { name: 'index.html', syntax: 'html', code: printMarkup(tokens, dialect) };
  return script === '' ? [markup] : [markup, { name: 'main.js', syntax: 'javascript', code: script }];
}

// The value of a setting inside an expression of a framework: the constant that holds it, or the value itself.
const expression = (setting: Setting, constants: readonly Constant[]): string =>
  constantFor(setting, constants) ?? (typeof setting.value === 'string' ? quoted(setting.value) : String(setting.value));

function reactFiles(tokens: readonly SampleToken[]): CodeFile[] {
  const constants = constantsOf(tokens);
  const setting = (one: Setting): string => {
    if (one.value === true) {
      return one.property.name;
    }
    return typeof one.value === 'string'
      ? `${one.property.name}="${inAttribute(one.value)}"`
      : `${one.property.name}={${expression(one, constants)}}`;
  };
  const components = new Set(tokens.filter(isComponent).map((token) => token.tag));
  const dialect: Dialect = {
    tag: (name) => (components.has(name) ? pascal(name) : name),
    attributes: attributesWith(setting, (tag) => tag.attributes.map((one) => jsxAttribute(one, tag.tag))),
    text: jsxText,
    voidEnd: ' />',
  };
  const markup = isOneElement(tokens) ? printMarkup(tokens, dialect, 2) : `    <>\n${printMarkup(tokens, dialect, 3)}\n    </>`;
  return [
    {
      name: 'Example.jsx',
      syntax: 'javascript',
      code: inParts(...importOf(usedComponents(tokens), 'react'), declared(constants), `export function Example() {\n  return (\n${markup}\n  );\n}`),
    },
  ];
}

// Whether the sample is one element with everything else inside it, which is what a component of React returns.
function isOneElement(tokens: readonly SampleToken[]): boolean {
  let depth = 0;
  let tops = 0;
  for (const token of tokens) {
    if (depth === 0 && token.kind !== 'close' && !(token.kind === 'text' && token.text.trim() === '')) {
      tops += token.kind === 'text' ? 2 : 1;
    }
    if (token.kind === 'open' && !token.alone) {
      depth += 1;
    }
    if (token.kind === 'close') {
      depth -= 1;
    }
  }
  return tops === 1;
}

function vueFiles(tokens: readonly SampleToken[]): CodeFile[] {
  const constants = constantsOf(tokens);
  const setting = (one: Setting): string => {
    const name = kebab(one.property.name);
    if (one.value === true) {
      return name;
    }
    return typeof one.value === 'string' ? `${name}="${inAttribute(one.value)}"` : `:${name}="${expression(one, constants)}"`;
  };
  const dialect: Dialect = { tag: asIs, attributes: attributesWith(setting, plainAttributes), text: asIs, voidEnd: '>' };
  const script = inParts(...importOf(usedComponents(tokens), 'vue'), declared(constants));
  const template = `<template>\n${printMarkup(tokens, dialect, 1)}\n</template>`;
  return [{ name: 'Example.vue', syntax: 'html', code: inParts(script === '' ? '' : `<script setup>\n${script}\n</script>`, template) }];
}

// Angular reads these three letters in a text as the start or the end of a command.
const angularText = (text: string): string => text.replace(/[{}@]/g, (letter) => `&#${letter.charCodeAt(0)};`);

function angularFiles(tokens: readonly SampleToken[]): CodeFile[] {
  const constants = constantsOf(tokens);
  const setting = (one: Setting): string =>
    typeof one.value === 'string' ? `${one.property.name}="${inAttribute(one.value)}"` : `[${one.property.name}]="${expression(one, constants)}"`;
  const dialect: Dialect = { tag: asIs, attributes: attributesWith(setting, plainAttributes), text: angularText, voidEnd: '>' };
  const names = usedComponents(tokens);
  const fields = constants
    .map(
      (one) => `  ${one.name}: ${pascal(one.tag)}['${one.setting}'] = ${printValue(one.value, one.name.length * 2 + one.tag.length + 12, '  ')};\n`,
    )
    .join('');
  const decorator = [
    '@Component({',
    "  selector: 'app-example',",
    ...(names.length === 0 ? [] : [`  imports: [${names.join(', ')}],`]),
    "  templateUrl: './example.component.html',",
    '})',
  ].join('\n');
  const body = `${decorator}\nexport class ExampleComponent {${fields === '' ? '' : `\n${fields}`}}`;
  return [
    { name: 'example.component.html', syntax: 'html', code: printMarkup(tokens, dialect) },
    {
      name: 'example.component.ts',
      syntax: 'typescript',
      code: inParts(["import { Component } from '@angular/core';", ...importOf(names, 'angular')].join('\n'), body),
    },
  ];
}

/** The code of a sample for every framework. */
export function exampleCode(sample: Sample, components: Components): ExampleCode {
  const tokens = readSample(sample, components);
  return { HTML: htmlFiles(tokens), React: reactFiles(tokens), Vue: vueFiles(tokens), Angular: angularFiles(tokens) };
}
