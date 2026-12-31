// What stops a custom component: in its template, in its stylesheet, and against the compiled library.
import { describe, expect, it } from 'vitest';
import type { JsonValue } from '../pipeline/schemas.ts';
import { builtProblems } from './check-built.ts';
import { styleProblems } from './check-styles.ts';
import { sampleProblems, templateProblems } from './check-template.ts';
import { parseDefinition } from './definition.ts';
import type { Definition } from './definition.ts';
import { lineOf } from './problem.ts';
import { readTemplate } from './template.ts';

const KNOWN = { prefix: 'cf', tags: new Set(['cf-button']), classes: new Set(['cf-stack']), handlers: ['save'] };

function define(rest: Readonly<Record<string, JsonValue>> = {}): Definition {
  const { definition } = parseDefinition({
    description: 'A list.',
    settings: { heading: { type: 'text', description: 'The words above.' }, topics: { type: 'list', description: 'The topics.' } },
    events: { choose: 'When a topic is chosen.' },
    samples: [{ name: 'One' }],
    ...rest,
  });
  if (definition === undefined) {
    throw new Error('The definition of the test is not valid');
  }
  return definition;
}

const wrongIn = (template: string, rest?: Readonly<Record<string, JsonValue>>): readonly string[] =>
  templateProblems(readTemplate(template), define(rest), KNOWN).map(({ line, message }) => `${line}: ${message}`);

describe('templateProblems', () => {
  it('finds none in a template that uses what there is', () => {
    const template = `<div class="cf-stack own {heading}"><h2>{heading}</h2><cf-button each="topic in topics" if="topic.on" on-cf-click="choose">{topic.label}</cf-button>
      <a on-click="save">Save</a><slot></slot></div>`;
    expect(wrongIn(template, { slots: { '': 'More.' } })).toEqual([]);
  });

  it('names a tag, a class, a value, and a handler that do not exist', () => {
    expect(wrongIn('<cf-buton\n class="cf-stak">{headin}</cf-buton>\n<a on-click="send">{a b}</a>')).toEqual([
      '1: there is no component <cf-buton>',
      '1: the library has no class "cf-stak"',
      '2: "headin" is neither a setting nor a state of component.json',
      '3: on-click="send": handlers.js exports no "send", and component.json has no event of this name',
      '3: {a b} is not the name of a value, such as {heading} or {topic.label}',
    ]);
  });

  it('does not let the list of an each use the name of its own entry', () => {
    expect(wrongIn('<b each="topic in topic.parts"></b>')).toEqual(['1: "topic" is neither a setting nor a state of component.json']);
    expect(wrongIn('<b if="shown"></b>')).toEqual(['1: "shown" is neither a setting nor a state of component.json']);
  });

  it('refuses scripts and styles, and what cannot be read', () => {
    expect(wrongIn('<script></script><p style="color: red" each="x"></p>')).toEqual([
      '1: a template holds no script: write it in handlers.js',
      '1: write the styles in styles.css, not in a style attribute',
      '1: each="x" must read as each="topic in topics"',
    ]);
  });

  it('compares the slots with the definition, in both directions', () => {
    expect(wrongIn('<slot name="extra"></slot>', { slots: { '': 'More.' } })).toEqual([
      '1: the slot "extra" is not in the "slots" of component.json',
      '1: the slot "" of component.json is nowhere in the template',
    ]);
    expect(wrongIn('<slot each="topic in topics" name="{topic.value}"></slot>', { slots: { sales: 'For sales.' } })).toEqual([]);
  });

  it('reads a long number, and comments that never end, in no noticeable time', () => {
    const start = performance.now();
    expect(styleProblems('/*'.repeat(100_000) + '--'.repeat(100_000))).toEqual([]);
    expect(styleProblems(`.x { border-width: ${'1'.repeat(100_000)}; }`)).toEqual([]);
    expect(performance.now() - start).toBeLessThan(500);
  });

  it('counts the lines of comments, selectors and values, and takes no selector for a declaration', () => {
    const sheet = '/* a\n b: red; */\n.x:hover {\n  gap: 1px;\n\n  color:\n    red;\n}\na:hover { border: 0 }';
    expect(styleProblems(sheet)).toEqual([{ line: 6, message: '"color: red" holds a color: use a token of a color' }]);
  });

  it('checks the HTML of a sample for tags, classes and elements that stay open', () => {
    expect(sampleProblems(readTemplate('<cf-x>a'), KNOWN)).toEqual(['<cf-x> is never closed', 'there is no component <cf-x>']);
  });
});

describe('styleProblems', () => {
  it.each([
    ['color: #fff', 'holds a color: use a token of a color'],
    ['background: linear-gradient(var(--a), rgb(1 2 3))', 'holds a color: use a token of a color'],
    ['border: 1px solid var(--cf-color-border)', 'holds a line: use a token of a border width'],
    ['border-color: Red', 'holds a color: use a token of a color'],
    ['font-family: Arial, sans-serif', 'holds a font: use a token of a type style'],
    ['border-start-start-radius: 4px', 'holds a corner: use a token of a radius'],
    ['stroke-width: 2px', 'holds a line: use a token of a border width'],
  ])('refuses %s', (declaration, problem) => {
    expect(styleProblems(`/* a\n b */\n.a { ${declaration}; }`)).toEqual([{ line: 3, message: `"${declaration}" ${problem}` }]);
  });

  it.each([
    'color: var(--cf-color-text)',
    'background: none',
    'border: var(--cf-border-width) solid currentcolor',
    'border-radius: 0',
    'border-radius: var(--cf-radius-md)',
    'border-collapse: collapse',
    'outline-offset: 2px',
    'font: inherit',
    'padding: 4px',
    'grid-template-areas: "red blue"',
  ])('takes %s', (declaration) => {
    expect(styleProblems(`.a { ${declaration} }`)).toEqual([]);
  });
});

describe('builtProblems', () => {
  const built = [{ tag: 'cf-button', props: [{ name: 'iconStart', attr: 'icon-start' }], events: [{ event: 'cf-click' }] }];
  const problemsOf = (template: string, styles?: string): readonly string[] => {
    const { pieces } = readTemplate(template);
    const component = { id: 'a', folder: '/a', definition: define(), pieces, sheets: [], styles };
    return builtProblems([component], { prefix: 'cf', built, tokens: ':root { --cf-space-1: 4px; }' }).map((one) => lineOf({ ...one }));
  };

  it('finds a setting and an event that the library does not have', () => {
    expect(
      problemsOf('<cf-button icon-start="x" iconStart="x" slot="a" aria-label="b" icn="x" on-cf-clik="save" on-click="save"></cf-button>'),
    ).toEqual(['template.html:1: <cf-button> has no setting "icn"', 'template.html:1: no component has the event "cf-clik"']);
  });

  it('finds a token that does not exist, and leaves the properties of the application alone', () => {
    const styles = '.a { --cf-own: 1px; gap: var(--cf-space-1); margin: var(--cf-space-9) var(--cf-own) var(--other); }';
    expect(problemsOf('<b></b>', styles)).toEqual(['styles.css: there is no token --cf-space-9']);
  });
});
