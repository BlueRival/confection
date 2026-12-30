// Walks a template and says which names count at each element: the settings and the state of the component, and what `each` names around it.
import type { Attribute, Piece } from './template.ts';

/** The attributes that belong to the format and not to the element. */
export interface Directives {
  /** From `each="topic in topics"`: the name of one entry, and the way to the list. */
  readonly each?: { readonly name: string; readonly list: readonly string[] } | undefined;
  /** From `if="!sent"`: the way to the value, and whether it must be off. */
  readonly condition?: { readonly path: readonly string[]; readonly off: boolean } | undefined;
  /** From `on-cf-click="choose"`: the event of the element, and the name of a handler or of an event of the component. */
  readonly listeners: readonly { readonly event: string; readonly does: string }[];
  /** The attributes of the element itself. */
  readonly attributes: readonly Attribute[];
}

const EACH = /^([a-zA-Z]\w*) in ([a-zA-Z]\w*(?:\.\w+)*)$/;
const CONDITION = /^(!?)([a-zA-Z]\w*(?:\.\w+)*)$/;
const LISTENER = 'on-';

const valueOf = (attributes: readonly Attribute[], name: string): string | undefined => attributes.find((one) => one.name === name)?.value.trim();

/** What the attributes of an element say, and which of them cannot be read. */
export function directivesOf(attributes: readonly Attribute[]): { readonly directives: Directives; readonly wrong: readonly string[] } {
  const [eachText, conditionText] = [valueOf(attributes, 'each'), valueOf(attributes, 'if')];
  const [, name = '', list = ''] = EACH.exec(eachText ?? '') ?? [];
  const [, off = '', path = ''] = CONDITION.exec(conditionText ?? '') ?? [];
  return {
    directives: {
      each: name === '' ? undefined : { name, list: list.split('.') },
      condition: path === '' ? undefined : { path: path.split('.'), off: off !== '' },
      listeners: attributes
        .filter((one) => one.name.startsWith(LISTENER))
        .map((one) => ({ event: one.name.slice(LISTENER.length), does: one.value })),
      attributes: attributes.filter((one) => one.name !== 'each' && one.name !== 'if' && !one.name.startsWith(LISTENER)),
    },
    wrong: [
      ...(eachText !== undefined && name === '' ? [`each="${eachText}" must read as each="topic in topics"`] : []),
      ...(conditionText !== undefined && path === '' ? [`if="${conditionText}" must be the name of a value, with a ! before it for "not"`] : []),
    ],
  };
}

/** A piece of a template with the names that `each` gives there, the innermost last. */
export interface Placed {
  readonly piece: Piece;
  readonly names: readonly string[];
  /** For an element: what its attributes say. */
  readonly directives?: Directives;
}

/** Every piece with the names that count at it. The list of an `each` is read outside of it, so its own name does not count there. */
export function placed(pieces: readonly Piece[]): readonly Placed[] {
  const open: (string | undefined)[] = [];
  const names = (): string[] => open.filter((name) => name !== undefined);
  return pieces.map((piece) => {
    if (piece.kind === 'close') {
      open.pop();
      return { piece, names: names() };
    }
    if (piece.kind === 'text') {
      return { piece, names: names() };
    }
    const { directives } = directivesOf(piece.attributes);
    open.push(directives.each?.name);
    return { piece, names: names(), directives };
  });
}
