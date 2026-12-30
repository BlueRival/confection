// The edits that the build makes to files that the Stencil build wrote: each takes text and gives text.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { namedOutputs } from './angular/outputs.ts';
import { elementsSheet, isItemStylesheet } from './elements/elements-sheet.ts';
import { htmlElementTypes } from './react/element-types.ts';
import { defineNames, loaderModule, LOADER_TYPES } from './register/load-confection.ts';
import { keepEarlyValues } from './register/early-values.ts';
import { deliverEvents } from './register/event-delivery.ts';
import { elementInterface, globalElementInterfaces } from './register/element-interface.ts';
import { infoScaleSheet } from './values/scale-alias.ts';

describe('namedOutputs', () => {
  it('names each output after its event and drops the list of outputs', () => {
    const source =
      "@Component({\n  inputs: ['a'],\n  outputs: ['cf-change', 'cf-open-change'],\n})\nclass A {\n  @Output() cfChange = new EventEmitter();\n  @Output() cfOpenChange = new EventEmitter();\n}\n";
    const made = namedOutputs(source);
    expect(made).toContain("@Output('cf-change') cfChange = ");
    expect(made).toContain("@Output('cf-open-change') cfOpenChange = ");
    expect(made).not.toContain('outputs: [');
  });

  it('refuses an output with no event name', () => {
    expect(() => namedOutputs('  @Output() cfGone = new EventEmitter();')).toThrow('output cfGone with no event name');
  });
});

describe('htmlElementTypes', () => {
  const SOURCE = [
    "import type { StencilReactComponent, EventName } from '@stencil/react-output-target/runtime';",
    'export const CfButton: StencilReactComponent<CfButtonElement, CfButtonEvents, Components.CfButton> = /*@__PURE__*/ createComponent<CfButtonElement, CfButtonEvents, Components.CfButton>({',
    "    tagName: 'cf-button',",
    '    elementClass: CfButtonElement,',
    '});',
    '',
  ].join('\n');

  it('types the element of each tag as an HTML element with the settings of the tag', () => {
    const made = htmlElementTypes(SOURCE);
    expect(made).toContain('export const CfButton: TagComponent<CfButtonEvents, Components.CfButton> = ');
    expect(made).toContain('createComponent<TagElement<Components.CfButton>, CfButtonEvents, Components.CfButton>');
    expect(made).toContain('elementClass: CfButtonElement as never,');
    expect(made).toContain('}) as never;');
    expect(made).toContain('type TagElement<C> = ');
  });

  it.each([
    ['wrappers with no import of the runtime types', 'export const A = 1;', 'do not import the types of the runtime'],
    ['wrappers with no component', "import type { StencilReactComponent, EventName } from 'x';\n", 'have no component to type'],
  ])('refuses %s', (_what, source, message) => {
    expect(() => htmlElementTypes(source)).toThrow(message);
  });
});

describe('the module that registers every component', () => {
  it('finds each register function once, in the order of the names', () => {
    const declarations = 'export { defineCustomElementCfTag, defineCustomElementCfButton, defineCustomElementCfModal };';
    expect(defineNames(`${declarations}\ndeclare const defineCustomElementCfTag: x;`)).toEqual([
      'defineCustomElementCfButton',
      'defineCustomElementCfModal',
      'defineCustomElementCfTag',
    ]);
    expect(defineNames('export {};')).toEqual([]);
  });

  it('calls every register function in one function', () => {
    expect(loaderModule(['defineA', 'defineB'])).toBe(
      "import { defineA, defineB } from './index.js';\nexport function loadConfection() {\n  defineA();\n  defineB();\n}\n",
    );
    expect(LOADER_TYPES).toContain('export declare function loadConfection(): void;');
  });
});

// library-tests/load-confection.test.ts shows in each browser what the edit does.
describe('the values that an element had before it became a component', () => {
  it('refuses a runtime of Stencil that no longer has a place it edits', () => {
    const runtime = readFileSync(new URL('../../node_modules/@stencil/core/internal/client/index.js', import.meta.url), 'utf8');
    expect(() => keepEarlyValues(runtime)).not.toThrow();
    for (const part of ['var H = win.HTMLElement', 'registerHost(this, cmpMeta);']) {
      expect(() => keepEarlyValues(runtime.replace(part, ''))).toThrow('The runtime of Stencil has changed');
    }
  });
});

// src/shared/event-delivery.spec.ts shows what the edit does.
describe('the way of the events of the library', () => {
  it('refuses a runtime of Stencil that no longer has a place it edits', () => {
    const runtime = readFileSync(new URL('../../node_modules/@stencil/core/internal/client/index.js', import.meta.url), 'utf8');
    expect(deliverEvents(runtime)).toContain('eventDelivery.deliver(elm, event);');
    for (const part of ['var createEvent = (ref, name, flags) => {', 'return emitEvent(elm, name, {']) {
      expect(() => deliverEvents(runtime.replace(part, ''))).toThrow('The runtime of Stencil has changed');
    }
  });
});

describe('the interface of an element', () => {
  it('puts the settings of the tag after the HTML properties of the same name', () => {
    expect(elementInterface('interface CfTag extends Components.CfTag, HTMLElement {}')).toBe(
      'interface CfTag extends Omit<Components.CfTag, keyof HTMLElement>, HTMLElement {}',
    );
    expect(globalElementInterfaces('    interface HTMLCfTagElement extends Components.CfTag, HTMLStencilElement {')).toBe(
      '    interface HTMLCfTagElement extends Omit<Components.CfTag, keyof HTMLStencilElement>, HTMLStencilElement {',
    );
  });

  it('says that an event of a component has its source', () => {
    const made = globalElementInterfaces(
      'export interface CfTagCustomEvent<T> extends CustomEvent<T> {\n    detail: T;\n    target: HTMLCfTagElement;\n}',
    );
    expect(made).toMatch(/readonly source: HTMLElement;\n {4}detail: T;\n {4}target: HTMLCfTagElement;/);
  });
});

describe('the stylesheet of the classes', () => {
  it('starts with the order of the layers, then the tokens, the base, and the items', () => {
    expect(elementsSheet({ prefix: 'ab', tokens: 'T', base: 'B', items: ['1', '2'] })).toBe('@layer ab.base, ab.elements;\nT\nB\n1\n2');
  });

  it.each([
    ['/c/a/a.css', true],
    ['/c/a/a.host.css', false],
    ['/c/base/base.css', false],
    ['/c/a/a.tsx', false],
  ])('%s is the stylesheet of an item: %s', (file, expected) => {
    expect(isItemStylesheet(file, '/c/base')).toBe(expected);
  });

  it('gives the heatmap the classes of the info scale of the config', () => {
    const sheet = infoScaleSheet({ scales: { info: 'teal' } } as never, 'ab');
    expect(sheet.match(/\.ab-heatmap__cell--teal-\d \{ fill: var\(--ab-color-dataviz-sequential-teal-\d\); \}/g)).toHaveLength(9);
  });
});
