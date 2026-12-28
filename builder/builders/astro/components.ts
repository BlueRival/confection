// The entry of the library for Astro: one component for each tag, and the integration that draws the components on the server. An Astro component is a
// text file that the build of the application compiles. Decided here, without a file.
import type { DocsComponent } from '../../boundaries/stencil-docs.ts';

/** The folder of the entry in the library, and the file in it that every other one calls. */
export const ASTRO_FOLDER = 'astro';
export const ASTRO_RUNTIME = 'runtime.js';

const nameOf = (tag: string): string => tag.replace(/(?:^|-)([a-z0-9])/gu, (_, letter: string) => letter.toUpperCase());
const dashed = (name: string): string => name.replace(/[A-Z]/gu, (letter) => `-${letter.toLowerCase()}`);

const namedSlot = (name: string): string =>
  `{Astro.slots.has('${name}') && <astro-slot-content name="${name}"><slot name="${name}" /></astro-slot-content>}`;

function componentFile({ tag, props, slots }: DocsComponent): string {
  const own = Object.fromEntries(props.map(({ name, attr }) => [name, attr ?? dashed(name)]));
  const named = slots.filter(({ name }) => name !== '').map(({ name }) => namedSlot(name));
  return `---
import { attributesOf } from '../attributes.js';
const own = ${JSON.stringify(own)};
---
<${tag} {...attributesOf(Astro.props, own)}><slot />${named.join('')}</${tag}>
<script>
import { defineCustomElement } from '../../html/${tag}.js';
defineCustomElement();
</script>
`;
}

// The types name nothing of Astro: its own types have errors when an application checks the types of its packages.
const COMPONENT_TYPES = `import type { JSX } from '../../html/index.js';
type Settings<Own> = { [Name in keyof Own as Name extends \`on\${string}\` ? never : Name]: Own[Name] };
type Value = string | number | boolean | null | undefined;
/** What every tag of HTML takes, as Astro writes it. */
interface Attributes {
  class?: string;
  'class:list'?: object | string;
  style?: string | Record<string, Value>;
  id?: string;
  slot?: string;
  title?: string;
  lang?: string;
  dir?: 'ltr' | 'rtl' | 'auto';
  role?: string;
  hidden?: boolean;
  tabindex?: number | string;
  'set:html'?: string | object;
  'set:text'?: string;
  'transition:name'?: string;
  'transition:persist'?: boolean | string;
  [name: \`data-\${string}\` | \`aria-\${string}\`]: Value;
  children?: any;
}
type Component<Own> = (props: Settings<Own> & Omit<Attributes, keyof Own>) => any;
`;

const ATTRIBUTES = `import { serializeProperty } from '../hydrate/index.mjs';
import { attributesWith } from './${ASTRO_RUNTIME}';
export const attributesOf = attributesWith(serializeProperty);
`;
const MIDDLEWARE = `import { renderToString } from '../hydrate/index.mjs';
import { drawWith } from './${ASTRO_RUNTIME}';
export const onRequest = drawWith(renderToString);
`;
const INTEGRATION = `/** The integration for astro.config.mjs: it draws the components of every page on the server. */
export default function confection() {
  return {
    name: 'confection',
    hooks: {
      'astro:config:setup': ({ addMiddleware }) => addMiddleware({ order: 'post', entrypoint: new URL('./middleware.js', import.meta.url) }),
    },
  };
}
`;
const INTEGRATION_TYPES = `/** The integration for astro.config.mjs: it draws the components of every page on the server. */
export default function confection(): {
  name: string;
  hooks: { 'astro:config:setup': (options: { addMiddleware: (middleware: { order: 'pre' | 'post'; entrypoint: string | URL }) => void }) => void };
};
`;

/** The files of the entry for Astro, by their place in its folder. */
export function astroFiles(components: readonly DocsComponent[]): ReadonlyMap<string, string> {
  const names = components.map(({ tag }) => nameOf(tag));
  return new Map([
    ['index.js', INTEGRATION],
    ['index.d.ts', INTEGRATION_TYPES],
    ['middleware.js', MIDDLEWARE],
    ['attributes.js', ATTRIBUTES],
    ['components/index.js', names.map((name) => `export { default as ${name} } from './${name}.astro';\n`).join('')],
    ['components/index.d.ts', COMPONENT_TYPES + names.map((name) => `export declare const ${name}: Component<JSX.${name}>;\n`).join('')],
    ...components.map((component) => [`components/${nameOf(component.tag)}.astro`, componentFile(component)] as const),
  ]);
}
