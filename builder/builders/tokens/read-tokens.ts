// The tokens of one theme from the text of its token files, decided without a file: the groups of all the files as one tree, and every alias followed to
// the value it points at.
import { isToken, parseTokenTree } from '../../boundaries/token-tree.ts';
import type { Token as WrittenToken, TokenTree } from '../../boundaries/token-tree.ts';
import { BuilderError } from '../../pipeline/builder-error.ts';
import { parsed } from '../../pipeline/schemas.ts';
import { aliasTarget, isAlias } from '../../services/token-values.ts';
import { tokenSchema } from './token-css.ts';
import type { Token } from './token-css.ts';

/** A token file: where it is, and its text. */
export interface TokenFile {
  readonly path: string;
  readonly text: string;
}

/** What one file has at a place of the tree. */
interface Member {
  readonly file: string;
  readonly member: WrittenToken | TokenTree;
}

interface Place {
  readonly path: readonly string[];
  readonly members: readonly Member[];
}

interface PlacedToken {
  readonly path: readonly string[];
  readonly file: string;
  readonly token: WrittenToken;
}

// The places inside a group, which several files can have: every name in it, in the order that the files give them.
function placesInside({ path, members }: Place): Place[] {
  const inside = new Map<string, Member[]>();
  for (const { file, member } of members) {
    if (isToken(member)) {
      continue;
    }
    for (const [name, child] of Object.entries(member)) {
      inside.set(name, [...(inside.get(name) ?? []), { file, member: child }]);
    }
  }
  return [...inside].map(([name, found]) => ({ path: [...path, name], members: found }));
}

// The token at a place, or nothing when the place is a group. Only one file can have a token.
function tokenAt({ path, members }: Place): PlacedToken | undefined {
  const [first, second] = members;
  if (second !== undefined && first !== undefined && members.some(({ member }) => isToken(member))) {
    throw new BuilderError(`${second.file}: ${path.join('.')} is already in ${first.file}`);
  }
  return first !== undefined && isToken(first.member) ? { path, file: first.file, token: first.member } : undefined;
}

// Every token of the files. The tokens of a group stand together, at the place of the first file that has the group.
function placedTokens(files: readonly TokenFile[]): PlacedToken[] {
  const tokens: PlacedToken[] = [];
  const pending: Place[] = [{ path: [], members: files.map(({ path, text }) => ({ file: path, member: parseTokenTree(text, path) })) }];
  for (let place = pending.pop(); place !== undefined; place = pending.pop()) {
    const token = tokenAt(place);
    if (token !== undefined) {
      tokens.push(token);
    }
    // The stack gives the last one pushed first, so the places go on it from the end.
    else {
      pending.push(...placesInside(place).toReversed());
    }
  }
  return tokens;
}

/** The value that `value` stands for: itself, or the value at the end of its aliases. */
type Follow = (value: WrittenToken['$value']) => WrittenToken['$value'];

// Follows the aliases of the token `from`. An alias that points at no token, or back at itself, is an error that names the file and the token.
function followerOf(from: PlacedToken, byName: ReadonlyMap<string, WrittenToken>): Follow {
  const place = `${from.file}: ${from.path.join('.')}`;
  return (written) => {
    const passed = new Set([from.path.join('.')]);
    let value = written;
    while (isAlias(value)) {
      const name = aliasTarget(value);
      if (passed.has(name)) {
        throw new BuilderError(`${place} points back at itself: ${[...passed, name].join(', ')}`);
      }
      const target = byName.get(name);
      if (target === undefined) {
        throw new BuilderError(`${place} points at ${name}, which is not a token`);
      }
      passed.add(name);
      value = target.$value;
    }
    return value;
  };
}

// The extensions of a token, with the aliases at the two ends of a fluid size followed. No other member of an extension can be an alias.
const followedExtensions = (extensions: NonNullable<WrittenToken['$extensions']>, follow: Follow) =>
  Object.fromEntries(
    Object.entries(extensions).map(([prefix, { fluid, ...rest }]) => [
      prefix,
      { ...rest, ...(fluid !== undefined && { fluid: { ...fluid, min: follow(fluid.min), max: follow(fluid.max) } }) },
    ]),
  );

/** Every token of the files, with its aliases followed. The tokens of a group stand together, at the place of the first file that has the group. A fault is a BuilderError that names the file and the token. */
export function readTokens(files: readonly TokenFile[]): readonly Token[] {
  const placed = placedTokens(files);
  const byName = new Map(placed.map(({ path, token }) => [path.join('.'), token]));
  return placed.map((from) => {
    const { path, file, token } = from;
    const follow = followerOf(from, byName);
    const read = {
      ...token,
      path,
      filePath: file,
      original: { $value: token.$value },
      $value: follow(token.$value),
      ...(token.$extensions !== undefined && { $extensions: followedExtensions(token.$extensions, follow) }),
    };
    return parsed(tokenSchema, read, `${file}: ${path.join('.')}`);
  });
}
