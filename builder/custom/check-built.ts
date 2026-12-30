// What can be checked of a custom component only when the library is compiled: the settings and the events of the components in its template, and the tokens in its
// stylesheet. Decided here, without a file.
import { declarationsOf } from './check-styles.ts';
import type { ReadComponent } from './read-components.ts';
import { directivesOf } from './template-names.ts';
import type { Piece } from './template.ts';

/** What a component of the built library takes and sends. */
export interface BuiltComponent {
  readonly tag: string;
  readonly props: readonly { readonly name: string; readonly attr?: string | undefined }[];
  readonly events: readonly { readonly event: string }[];
}

const OF_EVERY_ELEMENT = /^(?:aria-.+|data-.+|class|dir|hidden|id|inert|key|lang|part|role|slot|tabindex|title)$/;
const camel = (name: string): string => name.replace(/-([a-z0-9])/g, (_whole, letter: string) => letter.toUpperCase());

/** A problem of the template or the stylesheet of a component. */
export interface BuiltProblem {
  readonly id: string;
  readonly file: 'template.html' | 'styles.css';
  readonly line?: number;
  readonly message: string;
}

type Built = ReadonlyMap<string, BuiltComponent>;

function pieceProblems(piece: Piece, built: Built, events: ReadonlySet<string>, prefix: string): string[] {
  if (piece.kind !== 'open') {
    return [];
  }
  const { attributes, listeners } = directivesOf(piece.attributes).directives;
  const component = built.get(piece.tag);
  const isKnown = (name: string): boolean =>
    component === undefined || OF_EVERY_ELEMENT.test(name) || component.props.some((prop) => prop.name === camel(name) || prop.attr === name);
  return [
    ...attributes.filter(({ name }) => !isKnown(name)).map(({ name }) => `<${piece.tag}> has no setting "${name}"`),
    // An event of a part goes up through the elements around it, so any event of the library can be heard at any element.
    ...listeners
      .filter(({ event }) => event.startsWith(`${prefix}-`) && !events.has(event))
      .map(({ event }) => `no component has the event "${event}"`),
  ];
}

const TOKEN = /var\(\s*(--[\w-]+)/g;

/** The names of the custom properties that a stylesheet states, and those that it reads. */
const stated = (sheet: string): Set<string> =>
  new Set(
    declarationsOf(sheet)
      .map(({ property }) => property)
      .filter((property) => property.startsWith('--')),
  );

/** What is wrong with the components, now that the library is compiled. */
export function builtProblems(
  components: readonly ReadComponent[],
  { prefix, built, tokens }: { readonly prefix: string; readonly built: readonly BuiltComponent[]; readonly tokens: string },
): readonly BuiltProblem[] {
  const byTag = new Map(built.map((one) => [one.tag, one]));
  const events = new Set(built.flatMap((one) => one.events.map(({ event }) => event)));
  const known = stated(tokens);
  return components.flatMap(({ id, pieces, styles = '' }) => {
    const own = stated(styles);
    const reads = [...new Set([...styles.matchAll(TOKEN)].map(([, name = '']) => name))];
    return [
      ...pieces.flatMap((piece) =>
        pieceProblems(piece, byTag, events, prefix).map((message) => ({ id, file: 'template.html' as const, line: piece.line, message })),
      ),
      ...reads
        .filter((name) => name.startsWith(`--${prefix}-`) && !known.has(name) && !own.has(name))
        .map((name) => ({ id, file: 'styles.css' as const, message: `there is no token ${name}` })),
    ];
  });
}
