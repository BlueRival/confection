// The entries of the library for SolidJS: one component for each tag. SolidJS draws the tag itself, in the browser and on the server, so nothing here is
// compiled by the application. The entry `solid` is for the SolidJS of today, version 2, and the entry `solid-1` for version 1: the two versions have the
// element of a tag in different packages and under different names, so one file cannot serve both. Decided here, without a file.
import type { DocsComponent } from '../../boundaries/stencil-docs.ts';
import { componentName, SETTINGS_TYPE } from '../component-name.ts';

/** The folder of the entry in the library, and the file in it that needs nothing of SolidJS. Both entries run that one file. */
export const SOLID_FOLDER = 'solid';
export const SOLID_RUNTIME = 'runtime.js';
/** The folder of the entry for SolidJS 1. */
export const SOLID_1_FOLDER = 'solid-1';

// The packages that the application brings. SolidJS 2 has what draws in the browser in a package of its own.
const SOLID = 'solid-js';
const SOLID_WEB = '@solidjs/web';

// The first use of a component registers its tag, so an application holds only the components it uses. The tag never changes, which SolidJS 2 is told.
const COMPONENT = `import { dynamic } from '${SOLID_WEB}';
import { inSolid } from './${SOLID_RUNTIME}';
const component = (tag, define) => {
  let Tag;
  return (props) => {
    define();
    Tag ??= dynamic(() => tag, { static: true });
    return Tag(inSolid(props, tag));
  };
};
`;

const COMPONENT_1 = `import { createDynamic } from '${SOLID}/web';
import { inSolid1 } from '../${SOLID_FOLDER}/${SOLID_RUNTIME}';
const component = (tag, define) => (props) => {
  define();
  return createDynamic(() => tag, inSolid1(props, tag));
};
`;

const COMPONENT_TYPE = `import type { JSX } from '../html/index.js';
${SETTINGS_TYPE}type Component<Own, Tag extends keyof HTMLElementTagNameMap> = ComponentOf<
  Settings<Own> & Omit<Solid.HTMLAttributes<HTMLElementTagNameMap[Tag]>, keyof Settings<Own>>
>;
`;

const TYPES = `import type { Component as ComponentOf } from '${SOLID}';
import type { JSX as Solid } from '${SOLID_WEB}';
${COMPONENT_TYPE}`;

const TYPES_1 = `import type { Component as ComponentOf, JSX as Solid } from '${SOLID}';
${COMPONENT_TYPE}`;

const entry = (tag: string): string => `import { defineCustomElement as define${componentName(tag)} } from '../html/${tag}.js';
export const ${componentName(tag)} = /* @__PURE__ */ component('${tag}', define${componentName(tag)});
`;

function files(components: readonly DocsComponent[], [component, types]: readonly [string, string]): ReadonlyMap<string, string> {
  const tags = components.map(({ tag }) => tag);
  const declared = tags.map((tag) => `export declare const ${componentName(tag)}: Component<JSX.${componentName(tag)}, '${tag}'>;\n`);
  return new Map([
    ['index.js', component + tags.map(entry).join('')],
    ['index.d.ts', types + declared.join('')],
  ]);
}

/** The files of the entry for SolidJS 2, by their place in its folder. */
export const solidFiles = (components: readonly DocsComponent[]): ReadonlyMap<string, string> => files(components, [COMPONENT, TYPES]);

/** The files of the entry for SolidJS 1, by their place in its folder. */
export const solid1Files = (components: readonly DocsComponent[]): ReadonlyMap<string, string> => files(components, [COMPONENT_1, TYPES_1]);
