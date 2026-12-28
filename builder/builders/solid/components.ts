// The entry of the library for SolidJS: one component for each tag. SolidJS draws the tag itself, in the browser and on the server, so nothing here is
// compiled by the application. Decided here, without a file.
import type { DocsComponent } from '../../boundaries/stencil-docs.ts';
import { componentName, SETTINGS_TYPE } from '../component-name.ts';

/** The folder of the entry in the library, and the file in it that needs nothing of SolidJS. */
export const SOLID_FOLDER = 'solid';
export const SOLID_RUNTIME = 'runtime.js';

// The packages that the application brings.
const SOLID = 'solid-js';

// The first use of a component registers its tag, so an application holds only the components it uses.
const COMPONENT = `import { createDynamic } from '${SOLID}/web';
import { inSolid } from './${SOLID_RUNTIME}';
const component = (tag, define) => (props) => {
  define();
  return createDynamic(() => tag, inSolid(props, tag));
};
`;

const TYPES = `import type { Component as ComponentOf, JSX as Solid } from '${SOLID}';
import type { JSX } from '../html/index.js';
${SETTINGS_TYPE}type Component<Own, Tag extends keyof HTMLElementTagNameMap> = ComponentOf<
  Settings<Own> & Omit<Solid.HTMLAttributes<HTMLElementTagNameMap[Tag]>, keyof Settings<Own>>
>;
`;

const entry = (tag: string): string => `import { defineCustomElement as define${componentName(tag)} } from '../html/${tag}.js';
export const ${componentName(tag)} = /* @__PURE__ */ component('${tag}', define${componentName(tag)});
`;

/** The files of the entry for SolidJS, by their place in its folder. */
export function solidFiles(components: readonly DocsComponent[]): ReadonlyMap<string, string> {
  const tags = components.map(({ tag }) => tag);
  const types = tags.map((tag) => `export declare const ${componentName(tag)}: Component<JSX.${componentName(tag)}, '${tag}'>;\n`);
  return new Map([
    ['index.js', COMPONENT + tags.map(entry).join('')],
    ['index.d.ts', TYPES + types.join('')],
  ]);
}
