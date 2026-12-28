// The entry of the library for Ember: one component for each tag, in the format of an Ember addon. The build of the application compiles the templates.
// Decided here, without a file.
import type { DocsComponent } from '../../boundaries/stencil-docs.ts';
import { componentName, SETTINGS_TYPE } from '../component-name.ts';

/** The folder of the entry in the library, and the file in it that needs nothing of Ember. */
export const EMBER_FOLDER = 'ember';
export const EMBER_RUNTIME = 'runtime.js';

// The packages that the application brings.
const EMBER = '@ember';

// Ember tracks each argument that is read here, and calls updateModifier when one of them changes. The component has no class: `this` in its template is
// what the application gave it.
const SETTINGS = `import { capabilities as ofComponent, setComponentManager } from '${EMBER}/component';
import { capabilities as ofModifier, setModifierManager } from '${EMBER}/modifier';
import { applySettings } from './${EMBER_RUNTIME}';
const modifiers = {
  capabilities: ofModifier('3.22'),
  createModifier: (_, { positional }) => ({ args: positional[0], given: new Map() }),
  installModifier(state, element) {
    state.element = element;
    applySettings(element, state);
  },
  updateModifier: (state) => applySettings(state.element, state),
  destroyModifier() {},
};
export const settings = setModifierManager(() => modifiers, {});
const components = {
  capabilities: ofComponent('3.13'),
  createComponent: (_, { named }) => named,
  getContext: (args) => args,
};
export const component = (name) => setComponentManager(() => components, { name });
`;

// A file for each component, so that an application loads only those it uses.
function componentFile(tag: string): string {
  const name = componentName(tag);
  return `import { setComponentTemplate } from '${EMBER}/component';
import { precompileTemplate } from '${EMBER}/template-compilation';
import { defineCustomElement } from '../../html/${tag}.js';
import { component, settings } from '../settings.js';
defineCustomElement();
export const ${name} = setComponentTemplate(
  precompileTemplate('<${tag} ...attributes {{settings this}}>{{yield}}</${tag}>', { strictMode: true, scope: () => ({ settings }) }),
  component('${name}'),
);
`;
}

const TYPES = `import type { TemplateOnlyComponent } from '${EMBER}/component/template-only';
import type { JSX } from '../html/index.js';
${SETTINGS_TYPE}type Component<Own, Tag extends keyof HTMLElementTagNameMap> = TemplateOnlyComponent<{
  Element: HTMLElementTagNameMap[Tag];
  Args: Settings<Own>;
  Blocks: { default: [] };
}>;
`;

// The tool that makes an Ember application, ember-cli, asks each addon for its name with this file.
const mainFile = (library: string): string => `module.exports = { name: ${JSON.stringify(library)} };\n`;

/** The files of the entry for Ember, by their place in its folder. `library` is the name of the package. */
export function emberFiles(components: readonly DocsComponent[], library: string): ReadonlyMap<string, string> {
  const tags = components.map(({ tag }) => tag);
  return new Map([
    ['index.js', tags.map((tag) => `export { ${componentName(tag)} } from './components/${tag}.js';\n`).join('')],
    [
      'index.d.ts',
      TYPES + tags.map((tag) => `export declare const ${componentName(tag)}: Component<JSX.${componentName(tag)}, '${tag}'>;\n`).join(''),
    ],
    ['settings.js', SETTINGS],
    ['addon-main.cjs', mainFile(library)],
    ...tags.map((tag) => [`components/${tag}.js`, componentFile(tag)] as const),
  ]);
}
