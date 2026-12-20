// The design tokens as data, for the description of the library: every name of the `tokens` module with its custom property, its type, what it is for, and
// its value in each theme with the token that the value points at. Decided here, without a file, from the same tokens that the stylesheet is written from.
import { z } from 'zod';
import { describedTokenSchema } from '../../boundaries/token-description.ts';
import type { DescribedToken } from '../../boundaries/token-description.ts';
import { BuilderError } from '../../pipeline/builder-error.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';
import { aliasTarget, isAlias } from '../../services/token-values.ts';
import { TYPE_PROPS, customMediaName, entries, index, refName } from './token-css.ts';
import type { Token, TokenNames } from './token-css.ts';

const partsSchema = z.record(z.string(), z.json());

/** One name of the `tokens` module in one theme. `part` is the part of a text style that it is. */
interface Member {
  readonly token: Token;
  readonly part?: string;
  readonly value: { readonly value: string; readonly alias?: string };
}

// What the file of the token wrote for a member: the value of the token, or that of one part of a text style. The parts that come from the extensions point at no token.
function writtenValue(token: Token, part: string | undefined): JsonValue | undefined {
  const written = token.original.$value;
  if (part === undefined) {
    return written;
  }
  const key = TYPE_PROPS.find(([, property]) => property === part)?.[0];
  return key === undefined ? undefined : partsSchema.parse(written)[key];
}

// Every member of every token of a theme by its dotted name, in the order of the files.
function membersOf(names: TokenNames, tokens: readonly Token[]): Map<string, Member> {
  const byPath = index(tokens);
  return new Map(
    tokens.flatMap((token) =>
      entries(names, token, byPath, false).map(([segments, value]): [string, Member] => {
        const part = segments[token.path.length];
        const written = writtenValue(token, part);
        return [
          segments.join('.'),
          { token, ...(part !== undefined && { part }), value: { value, ...(isAlias(written) && { alias: aliasTarget(written) }) } },
        ];
      }),
    ),
  );
}

/** The tokens of both themes, in the order of the files of the light theme. The themes have the same names; a name that only one has is an error. */
export function describeTokens(names: TokenNames, light: readonly Token[], dark: readonly Token[]): readonly DescribedToken[] {
  const inDark = membersOf(names, dark);
  return [...membersOf(names, light)].map(([name, { token, part, value }]) => {
    const other = inDark.get(name);
    if (other === undefined) {
      throw new BuilderError(`The dark theme has no token ${name}`);
    }
    const { $description: description } = token;
    const ownInDark = other.token.$description;
    return describedTokenSchema.parse({
      name,
      property: refName(names.prefix, name),
      type: part ?? token.$type,
      description,
      ...(part !== undefined && { style: token.path.join('.') }),
      ...(token.path[0] === 'breakpoint' && { customMedia: customMediaName(names.prefix, token.path[1] ?? '') }),
      light: value,
      dark: { ...other.value, ...(ownInDark !== description && { description: ownInDark }) },
    });
  });
}
